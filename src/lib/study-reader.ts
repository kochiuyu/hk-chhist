// Leave the site menu and the topic chooser in view. Embedded players only
// need to reserve space for a sticky masthead. Full views use the whole screen.
const header = document.querySelector<HTMLElement>('.masthead')!;
const picker = document.querySelector<HTMLElement>('[data-study-hub] .study-picker');
const measure = () => {
  if (picker) document.documentElement.style.setProperty('--study-header', header.offsetHeight + 'px');
  const space = (picker || getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0)
    + (picker?.offsetHeight ?? 0);
  document.documentElement.style.setProperty('--study-offset', space + 'px');
};
const observer = new ResizeObserver(measure);
observer.observe(header);
if (picker) observer.observe(picker);
measure();

export function studyReader(root: HTMLElement, pause: () => void) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const pages = find('[data-pages]');
  const prev = find<HTMLButtonElement>('[data-page-prev]');
  const next = find<HTMLButtonElement>('[data-page-next]');
  const count = find('[data-page-count]');
  const notes = find<HTMLButtonElement>('[data-notes]');
  const caption = notes.textContent;
  const read = find<HTMLButtonElement>('[data-read]');
  const expand = read.textContent;
  let returnPage = 0;
  let firstPage = 0;
  let page = 0;
  let saved = 0;
  let showingNotes = false;

  root.classList.add('study-viewer');
  find('.study-pagination').hidden = false;

  // One CSS column per page. Use the actual rendered width so changes of
  // font, orientation and language reflow text without chopping lines.
  function show(index: number) {
    const width = pages.clientWidth;
    if (!width) return;
    const total = Math.max(1, Math.round(pages.scrollWidth / width));
    page = Math.max(0, Math.min(total - 1, index));
    pages.scrollLeft = page * pages.getBoundingClientRect().width;
    pages.scrollTop = 0;
    prev.disabled = page === 0;
    next.disabled = page === total - 1;
    const label = (page + 1) + ' / ' + total;
    if (count.textContent !== label) count.textContent = label;
  }
  function reveal(target: Element) {
    const rect = target.getClientRects()[0];
    if (!rect || !pages.clientWidth) return;
    const offset = rect.left - pages.getBoundingClientRect().left + pages.scrollLeft;
    show(Math.floor((offset + 1) / pages.getBoundingClientRect().width));
  }
  function about(open: boolean) {
    showingNotes = open;
    pages.classList.toggle('show-notes', open);
    notes.setAttribute('aria-pressed', String(open));
    notes.textContent = open ? notes.dataset.back! : caption;
  }
  function setReading(open: boolean) {
    root.classList.toggle('reading', open);
    read.setAttribute('aria-pressed', String(open));
    read.textContent = open ? read.dataset.back! : expand;
  }
  read.addEventListener('click', () => {
    pause();
    const open = !root.classList.contains('reading');
    // Follow the first visible paragraph after reflow. If the student just
    // glanced at the larger page, return to the original position exactly.
    const bounds = pages.getBoundingClientRect();
    const anchor = Array.from(pages.querySelectorAll('h3,p,label,summary,button,textarea,li')).find(node =>
      Array.from(node.getClientRects()).some(r => r.left >= bounds.left - 1 && r.left < bounds.right - 1));
    if (open) returnPage = page;
    setReading(open);
    if (!open && page === firstPage) show(returnPage);
    else if (anchor) reveal(anchor);
    else show(0);
    if (open) firstPage = page;
  });
  function start() {
    if (root.classList.contains('reading')) setReading(false);
    if (showingNotes) about(false);
    show(0);
  }
  notes.addEventListener('click', () => {
    pause();
    if (!showingNotes) saved = page;
    about(!showingNotes);
    show(showingNotes ? 0 : saved);
  });
  prev.addEventListener('click', () => { pause(); show(page - 1); });
  next.addEventListener('click', () => { pause(); show(page + 1); });
  pages.addEventListener('focusin', e => reveal(e.target as Element));
  pages.addEventListener('toggle', e => {
    if (!(e.target instanceof HTMLDetailsElement)) return;
    const summary = e.target.querySelector('summary')!;
    reveal(e.target.open && summary.nextElementSibling ? summary.nextElementSibling : summary);
  }, true);
  pages.addEventListener('click', e => {
    pause();
    const target = e.target as HTMLElement;
    if (target.matches('[data-check]')) reveal(find('[data-feedback]'));
    if (target.matches('[data-retry]')) show(0);
  });
  new ResizeObserver(() => show(page)).observe(pages);
  // Catch recalculation after grading a question, changing a step, sharing
  // a link, showing a note or opening the model answer.
  new MutationObserver(() => show(page)).observe(pages, {
    subtree: true, childList: true, attributeFilter: ['hidden', 'open'],
  });
  return { start, reveal };
}
