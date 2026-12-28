import { isAnswer, prefix, read, type Answer } from './draft-store';

const format = 'hk-chhist-drafts';
const version = 1;
const maxSize = 16 * 1024 * 1024;
type Entry = Answer & { id: string };
type Choice = { entry: Entry; previous: string | null; box: HTMLInputElement };

// Import only current exercise/field pairs. A file can never supply a storage key,
// a link, a prompt or markup.
function parse(text: string, fields: Map<string, string>): Entry[] {
  const data = JSON.parse(text);
  if (data?.format !== format || data.version !== version || !Array.isArray(data.answers)
      || !data.answers.length || data.answers.length > fields.size) throw new Error('Invalid backup');
  const ids = new Set<string>();
  return data.answers.map(({ id, text, updated }: Entry) => {
    if (!fields.has(id) || ids.has(id) || !isAnswer({ text, updated })
        || !Number.isFinite(new Date(updated).getTime())) {
      throw new Error('Invalid draft');
    }
    ids.add(id);
    return { id, text, updated };
  });
}

function write(selected: Choice[]) {
  const written: Choice[] = [];
  try {
    for (const { entry, previous } of selected) {
      if (localStorage.getItem(prefix + entry.id) !== previous) return 'changed';
    }
    // Free space first when a replacement is shorter. Restore the original
    // strings in reverse order if a later write runs out of room.
    selected.sort((a, b) => (a.entry.text.length - (a.previous?.length ?? 0))
      - (b.entry.text.length - (b.previous?.length ?? 0)));
    for (const choice of selected) {
      const { id, text, updated } = choice.entry;
      localStorage.setItem(prefix + id, JSON.stringify({ text, updated }));
      written.push(choice);
    }
    return 'success';
  } catch {
    let result = 'failed';
    for (const { entry, previous } of written.reverse()) {
      try {
        if (previous === null) localStorage.removeItem(prefix + entry.id);
        else localStorage.setItem(prefix + entry.id, previous);
      } catch {
        result = 'partial';
      }
    }
    return result;
  }
}

export function setupTransfer(panel: HTMLElement, rows: HTMLElement[], restore: () => void) {
  const root = panel.querySelector<HTMLElement>('#draft-transfer')!;
  const status = root.querySelector<HTMLElement>('[data-transfer-status]')!;
  const download = root.querySelector<HTMLButtonElement>('[data-export]')!;
  const choose = root.querySelector<HTMLButtonElement>('[data-import]')!;
  const input = root.querySelector<HTMLInputElement>('input[type=file]')!;
  const preview = root.querySelector<HTMLElement>('[data-preview]')!;
  const review = root.querySelector<HTMLElement>('.review')!;
  const template = root.querySelector('template')!;
  const apply = root.querySelector<HTMLButtonElement>('[data-apply]')!;
  const fields = new Map<string, string>();
  for (const row of rows) {
    const title = row.querySelector('a')!.textContent!.replace(/ →$/, '');
    for (const [field, name] of Object.entries(JSON.parse(row.dataset.fields!))) {
      fields.set(row.dataset.path + '#' + field, title + ' · ' + name);
    }
  }

  let choices: Choice[] = [];
  let revision = 0;
  function notify(key: string, error = false, count = 0) {
    status.textContent = root.dataset[key]!.replace('{n}', String(count));
    status.classList.toggle('error', error);
  }
  function reset() {
    revision++;
    choices = [];
    input.value = '';
    preview.hidden = true;
    review.replaceChildren();
    status.textContent = '';
  }

  download.addEventListener('click', () => {
    try {
      const answers: Entry[] = [];
      for (const id of fields.keys()) {
        const saved = read(prefix + id);
        if (saved) answers.push({ id, text: saved.text, updated: saved.updated });
      }
      if (!answers.length) return notify('exportFailed', true);
      const blob = new Blob([JSON.stringify({ format, version, answers })], { type: 'application/json' });
      if (blob.size > maxSize) return notify('size', true);
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'hk-chhist-drafts-' + new Date().toISOString().slice(0, 10) + '.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      notify('exported', false, answers.length);
    } catch {
      notify('exportFailed', true);
    }
  });

  function selection() {
    const count = choices.filter(({ box }) => box.checked).length;
    apply.disabled = count === 0;
    apply.querySelector('span')!.textContent = String(count);
  }
  function show(entries: Entry[]) {
    // Group conflicts first so they stay visible even in a large backup.
    const conflicts = document.createDocumentFragment();
    const additions = document.createDocumentFragment();
    for (const entry of entries) {
      const key = prefix + entry.id;
      const previous = localStorage.getItem(key);
      const saved = read(key, previous);
      if (saved?.text === entry.text) continue;
      const row = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
      const box = row.querySelector('input')!;
      box.checked = !saved;
      row.querySelector('label span')!.textContent = fields.get(entry.id)!;
      row.querySelector<HTMLElement>('[data-new-label]')!.hidden = !!saved;
      row.querySelector<HTMLElement>('[data-different-label]')!.hidden = !saved;
      row.querySelector<HTMLElement>('[data-current]')!.hidden = !saved;
      if (saved) {
        row.querySelector('[data-current] p')!.textContent = saved.text;
        conflicts.append(row);
      } else {
        additions.append(row);
      }
      row.querySelector('[data-incoming]')!.textContent = entry.text;
      choices.push({ entry, previous, box });
    }
    if (!choices.length) return notify('identical');
    preview.querySelector('[data-new]')!.textContent = String(additions.childElementCount);
    preview.querySelector('[data-different]')!.textContent = String(conflicts.childElementCount);
    preview.querySelector('[data-same]')!.textContent = String(entries.length - choices.length);
    review.append(conflicts, additions);
    status.textContent = '';
    selection();
    preview.hidden = false;
    preview.querySelector('h4')!.focus();
  }

  choose.addEventListener('click', () => input.click());
  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) return;
    reset();
    if (file.size > maxSize) return notify('size', true);
    const pending = revision;
    notify('busy');
    let entries: Entry[];
    try {
      const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
      if (revision !== pending) return;
      entries = parse(text, fields);
    } catch {
      if (revision === pending) notify('invalid', true);
      return;
    }
    try {
      show(entries);
    } catch {
      reset();
      notify('failed', true);
    }
  });
  review.addEventListener('change', selection);
  root.querySelector('[data-cancel-import]')!.addEventListener('click', () => {
    reset();
    choose.focus();
  });
  apply.addEventListener('click', () => {
    const selected = choices.filter(({ box }) => box.checked);
    if (!selected.length) return;
    const result = write(selected);
    reset();
    restore();
    choose.focus();
    notify(result, result !== 'success', selected.length);
  });
  window.addEventListener('pagehide', reset);
  return {
    reset,
    update(count: number, blocked: boolean) {
      download.disabled = blocked || !count;
      choose.disabled = blocked;
    },
    invalidate() {
      if (preview.hidden) return;
      reset();
      notify('changed', true);
    },
  };
}
