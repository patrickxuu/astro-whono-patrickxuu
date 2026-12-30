// 文章目录的浮层与当前章节高亮；目录链接仍使用原生 hash 导航。
// 标题顶部越过此线即视为进入该章节。与 article-toc.css 中标题的 scroll-margin-block-start（56px）配套：
// 跳转后标题停在 56px，须越线；紧随其后的 H3（约 56 + 59px）不得越线。
const ACTIVE_LINE_OFFSET = 80;

type ActiveTocIndexInput = {
  tops: readonly number[];
  threshold: number;
  viewportHeight: number;
  atBottom: boolean;
  hashIndex: number;
};

// 返回最后一个顶部越过阈值线的标题；-1 表示尚未进入任何章节。
// 页面已滚到底时，末尾短章节的标题无法再上移到阈值线：优先采用仍在视口内的 hash 目标（刚点击的目录项），否则取最后一项。
export const resolveActiveTocIndex = ({
  tops,
  threshold,
  viewportHeight,
  atBottom,
  hashIndex
}: ActiveTocIndexInput): number => {
  let activeIndex = -1;
  tops.forEach((top, index) => {
    if (top <= threshold) activeIndex = index;
  });
  if (!atBottom) return activeIndex;

  const hashTop = tops[hashIndex];
  if (hashIndex > activeIndex && hashTop !== undefined && hashTop < viewportHeight) return hashIndex;
  return tops.length - 1;
};

const readLocationHashId = () => {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return '';
  }
};

export const initArticleToc = () => {
  const panel = document.getElementById('article-toc');
  const list = panel?.querySelector<HTMLElement>('.article-toc__list');
  const toggle = document.getElementById('article-toc-toggle');
  if (!panel || !list) return;

  const isExpanded = () => toggle?.getAttribute('aria-expanded') === 'true';

  const entries = Array.from(list.querySelectorAll<HTMLAnchorElement>('.article-toc__link')).flatMap((link) => {
    const heading = document.getElementById(link.getAttribute('href')?.slice(1) ?? '');
    return heading ? [{ link, heading }] : [];
  });
  if (!entries.length) return;

  let activeIndex = -1;
  let ticking = false;

  const keepLinkVisible = (link: HTMLElement) => {
    if (list.scrollHeight <= list.clientHeight) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < list.scrollTop) {
      list.scrollTop = top;
    } else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  };

  const setActive = (index: number) => {
    if (index === activeIndex) return;
    entries[activeIndex]?.link.removeAttribute('aria-current');
    activeIndex = index;
    const link = entries[index]?.link;
    if (!link) return;
    link.setAttribute('aria-current', 'location');
    keepLinkVisible(link);
  };

  const update = () => {
    ticking = false;
    // 窄屏时不为已收起的浮层持续读取正文布局；宽屏按钮由 CSS 隐藏。
    if (toggle?.offsetWidth && !isExpanded()) return;

    const viewportHeight = window.innerHeight;
    const hashId = readLocationHashId();
    setActive(resolveActiveTocIndex({
      tops: entries.map(({ heading }) => heading.getBoundingClientRect().top),
      threshold: ACTIVE_LINE_OFFSET,
      viewportHeight,
      // 不可滚动的短页面不算"到底"，避免一打开就高亮最后一项。
      atBottom: window.scrollY > 0 && window.scrollY + viewportHeight >= document.documentElement.scrollHeight - 2,
      hashIndex: hashId ? entries.findIndex(({ heading }) => heading.id === hashId) : -1
    }));
  };

  const scheduleUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  if (toggle) {
    const collapse = () => toggle.setAttribute('aria-expanded', 'false');

    toggle.addEventListener('click', () => {
      if (isExpanded()) {
        collapse();
        return;
      }
      toggle.setAttribute('aria-expanded', 'true');
      scheduleUpdate();
      const activeLink = entries[activeIndex]?.link;
      if (activeLink) keepLinkVisible(activeLink);
    });
    toggle.addEventListener('astro-whono:toc-dismiss', collapse);

    document.addEventListener('click', (event) => {
      if (!isExpanded() || !(event.target instanceof Element) || toggle.contains(event.target)) return;
      if (!panel.contains(event.target) || event.target.closest('.article-toc__link')) collapse();
    });
    document.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || event.key !== 'Escape' || !isExpanded()) return;
      event.preventDefault();
      collapse();
      toggle.focus({ preventScroll: true });
    });
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('astro-whono:reading-mode-change', scheduleUpdate);
  update();
};
