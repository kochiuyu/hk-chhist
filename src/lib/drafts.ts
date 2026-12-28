// Translation pages share a route and field IDs. Each answer has its own key
// so editing another question in a second tab cannot overwrite the first.
const prefix = 'hk-chhist-draft-v1:';
type Answer = { text: string; updated: number };

function read(key: string): Answer | undefined {
  const raw = localStorage.getItem(key);
  if (!raw) return;
  try {
    const item = JSON.parse(raw);
    if (typeof item?.text === 'string' && item.text.trim() && Number.isSafeInteger(item.updated)) {
      return item;
    }
  } catch {
    // Ignore a damaged record without blocking access to the other questions.
  }
}

function keys(start: string) {
  const matches: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(start)) matches.push(key);
  }
  return matches;
}

function setup(panel: HTMLElement) {
  const page = panel.dataset.draftPage!;
  const here = prefix + page + '#';
  const labels = panel.dataset;
  const status = panel.querySelector<HTMLElement>('[data-draft-status]')!;
  const clearPage = panel.querySelector<HTMLButtonElement>('[data-clear-drafts="page"]');
  const clearAll = panel.querySelector<HTMLButtonElement>('[data-clear-drafts="all"]')!;
  const resume = panel.querySelector<HTMLAnchorElement>('[data-resume-draft]');
  const list = panel.querySelector('ul');
  const rows = Array.from(panel.querySelectorAll<HTMLElement>('[data-path]'));
  const notes = new Map<HTMLTextAreaElement, HTMLElement>();
  const saved = new Map<string, number>();
  const unsaved = new Set<HTMLTextAreaElement>();
  let blocked = false;
  let lastUpdate = 0;

  function message(node: HTMLElement, text: string, error = false) {
    if (node.textContent !== text) node.textContent = text;
    node.classList.toggle('error', error);
  }

  function render(restored = false) {
    const failed = blocked || unsaved.size > 0;
    const latest = new Map<string, { id: string; updated: number }>();
    for (const [key, updated] of saved) {
      const [route, id] = key.slice(prefix.length).split('#');
      if (!/^[a-z][a-z0-9-]*$/.test(id ?? '')) continue;
      if (!latest.has(route) || updated >= latest.get(route)!.updated) latest.set(route, { id, updated });
    }
    const current = latest.get(page);
    if (list) {
      // Only link to known routes rendered by Astro, never to a stored URL.
      rows.sort((a,b) => (latest.get(b.dataset.path!)?.updated ?? 0) - (latest.get(a.dataset.path!)?.updated ?? 0));
      for (const row of rows) {
        const record = latest.get(row.dataset.path!);
        row.hidden = !record;
        if (record) row.querySelector('a')!.hash = record.id;
      }
      list.replaceChildren(...rows);
      list.hidden = !rows.some((row) => !row.hidden);
    }
    if (resume) {
      resume.hidden = !current;
      if (current) resume.href = '#' + current.id;
    }
    if (clearPage) clearPage.hidden = !current && !unsaved.size;
    clearAll.hidden = !saved.size && !unsaved.size;
    const ready = list && !list.hidden ? '' : labels.ready!;
    message(status, failed ? labels.failed! : current ? (restored ? labels.loaded! : labels.saved!) : ready, failed);
    for (const [field, note] of notes) {
      const issue = blocked || unsaved.has(field);
      message(note, issue ? labels.failed! : saved.has(here + field.id) ? labels.saved! : labels.ready!, issue);
    }
  }

  function change(field: HTMLTextAreaElement, text: string) {
    if (field.value === text) return;
    field.value = text;
    field.dispatchEvent(new Event('draftchange', { bubbles: true }));
  }

  function restore() {
    try {
      const stored = keys(prefix);
      saved.clear();
      const active = new Map<string, string>();
      for (const key of stored) {
        const item = read(key);
        if (!item) continue;
        saved.set(key, item.updated);
        lastUpdate = Math.max(lastUpdate, item.updated);
        if (key.startsWith(here)) active.set(key, item.text);
      }
      for (const field of notes.keys()) {
        if (!unsaved.has(field)) change(field, active.get(here + field.id) ?? '');
      }
      blocked = false;
    } catch {
      blocked = true;
    }
    render(true);
  }

  function save(field: HTMLTextAreaElement) {
    const key = here + field.id;
    try {
      if (field.value.trim()) {
        // Browser clocks can be rounded. Keep a strict order for resume links.
        const updated = Math.max(Date.now(), lastUpdate + 1);
        localStorage.setItem(key, JSON.stringify({ text: field.value, updated }));
        saved.set(key, updated);
        lastUpdate = updated;
      } else {
        localStorage.removeItem(key);
        saved.delete(key);
      }
      unsaved.delete(field);
      blocked = false;
    } catch {
      unsaved.add(field);
    }
    render();
  }

  if (page) {
    const template = panel.querySelector<HTMLElement>('[data-note-template]')!;
    for (const field of document.querySelectorAll<HTMLTextAreaElement>('main textarea[id]')) {
      const hint = template.firstElementChild!.cloneNode(true) as HTMLElement;
      field.after(hint);
      notes.set(field, hint.querySelector('span')!);
      field.addEventListener('input', () => save(field));
    }
  }

  const dialog = panel.querySelector('dialog')!;
  const prompt = dialog.querySelector('p')!;
  let scope: 'page' | 'all';
  function confirm(scopeToClear: 'page' | 'all') {
    scope = scopeToClear;
    prompt.textContent = prompt.dataset[scope]!;
    dialog.returnValue = 'cancel';
    dialog.showModal();
  }
  clearPage?.addEventListener('click', () => confirm('page'));
  clearAll.addEventListener('click', () => confirm('all'));
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'erase') return;
    try {
      for (const key of keys(scope === 'all' ? prefix : here)) localStorage.removeItem(key);
      unsaved.clear();
      restore();
      if (blocked) throw new Error('Draft storage unavailable');
      message(status, scope === 'all' ? labels.clearedAll! : labels.clearedPage!);
    } catch {
      message(status, labels.clearError!, true);
    }
    panel.focus();
  });

  panel.hidden = false;
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key.startsWith(prefix)) restore();
  });
}

const panel = document.querySelector<HTMLElement>('[data-draft-page]');
if (panel) setup(panel);
