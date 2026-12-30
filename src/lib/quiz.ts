// A question has the same id in its lesson, period, revision sets and translations.
type Results = Record<string, 'correct' | 'missed'>;
const key = 'hk-chhist-quiz-progress';
let unavailable = false;

function readResults(): Results {
  let raw: string | null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    unavailable = true;
    return {};
  }
  try {
    const saved = JSON.parse(raw ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, value]) => value === 'correct' || value === 'missed')) as Results;
  } catch {
    return {};
  }
}

let results = readResults();
function save(next: Results) {
  results = next;
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // Keep an in-memory record for this page even if storage is blocked or full.
    unavailable = true;
  }
}

function counts(ids: string[]) {
  const right = ids.filter((id) => results[id] === 'correct').length;
  const missed = ids.filter((id) => results[id] === 'missed').length;
  return { right, missed, checked: right + missed };
}

function element<T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string): T {
  return root.querySelector<T>(selector)!;
}

const progress = element(document, '[data-progress]');
const allIds = progress?.dataset.ids?.split(' ') ?? [];
function renderStats(ids: string[]) {
  const { right, missed, checked } = counts(ids);
  progress.hidden = false;
  element(progress, '[data-storage-warning]').hidden = !unavailable;
  element(progress, '[data-progress-right]').textContent = String(right);
  element(progress, '[data-progress-missed]').textContent = String(missed);
  const bar = element<HTMLProgressElement>(progress, 'progress');
  bar.max = ids.length || 1;
  bar.value = right;
  const total = progress.querySelector('[data-review-count]');
  if (total) total.textContent = String(ids.length);
  else {
    element(progress, '[data-total]').textContent = String(ids.length);
    element(progress, '[data-progress-checked]').textContent = String(checked);
  }
  return { right, missed, checked };
}

function dashboard(root: HTMLElement) {
  const review = element(root, '[data-review-link]');
  const clear = element(root, '[data-clear-progress]');
  const confirm = element(root, '[data-confirm]');
  const cancel = element(root, '[data-cancel]');
  const cleared = element(root, '[data-cleared]');

  function render() {
    const { checked, missed } = renderStats(allIds);
    review.hidden = !missed;
    clear.hidden = !checked || !confirm.hidden;
    cleared.hidden = true;
    document.querySelectorAll<HTMLElement>('[data-set]').forEach((card) => {
      const stats = counts(card.dataset.set!.split(' '));
      element(card, '[data-set-progress]').hidden = !stats.checked;
      element(card, '[data-right]').textContent = String(stats.right);
      element(card, '[data-missed-count]').hidden = !stats.missed;
      element(card, '[data-missed-count] b').textContent = String(stats.missed);
    });
  }
  clear.addEventListener('click', () => {
    clear.hidden = true;
    confirm.hidden = false;
    cancel.focus();
  });
  function cancelClear() {
    confirm.hidden = true;
    render();
    clear.focus();
  }
  cancel.addEventListener('click', cancelClear);
  confirm.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') cancelClear();
  });
  element(root, '[data-erase]').addEventListener('click', () => {
    save({});
    confirm.hidden = true;
    render();
    cleared.hidden = unavailable;
    if (!unavailable) cleared.focus();
  });
  render();
  return render;
}

function clearFeedback(question: HTMLElement) {
  question.classList.remove('is-correct', 'is-incorrect');
  element(question, '[data-feedback]').textContent = '';
  element(question, '[data-explain]').hidden = true;
}

function resetQuestion(question: HTMLElement) {
  question.querySelectorAll('input').forEach((input) => {
    if (input.type === 'radio') input.checked = false;
    else input.value = '';
  });
  clearFeedback(question);
}

// Accept width, spacing, romanisation and punctuation variants, but require a
// complete match against a teacher-supplied answer in one of the three languages.
function normalise(value: string) {
  return value.normalize('NFKC').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u030c]/g, '').replace(/[\s’'‐‑–]/g, '').replace(/(\p{L})-(?=\p{L})/gu, '$1')
    .replace(/[.。]+$/, '').replace(/衞/g, '衛').replace(/爲/g, '為');
}

function quiz(root: HTMLElement) {
  const review = root.hasAttribute('data-review');
  const questions = Array.from(root.querySelectorAll<HTMLElement>('[data-quiz-q]'));
  const retry = root.querySelector<HTMLButtonElement>('[data-retry-missed]');
  const label = retry?.textContent;
  const redo = root.querySelector<HTMLButtonElement>('[data-redo]');
  const resume = root.querySelector<HTMLAnchorElement>('[data-first-unanswered]');
  const printing = document.querySelector<HTMLElement>('[data-print-options]');
  if (printing) {
    printing.hidden = false;
    printing.querySelectorAll<HTMLButtonElement>('[data-print-quiz]').forEach((button) => {
      button.addEventListener('click', async () => {
        // Offscreen pictures may still be waiting for a scroll when a worksheet is requested.
        if (button.dataset.printQuiz === 'worksheet') {
          const images = root.querySelectorAll<HTMLImageElement>('[data-quiz-q]:not([hidden]) img');
          await Promise.allSettled(Array.from(images, (image) => {
            image.loading = 'eager';
            return image.decode();
          }));
        }
        document.documentElement.dataset.printMode = button.dataset.printQuiz;
        window.print();
      });
    });
    window.addEventListener('afterprint', () => { delete document.documentElement.dataset.printMode; });
  }
  let filtering = review;
  let visible = allIds;
  let mode = 'all';
  const modes = root.querySelector<HTMLElement>('[data-modes]');
  if (modes) {
    modes.hidden = false;
    modes.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((button) => {
      button.addEventListener('click', () => {
        mode = button.dataset.mode!;
        show(false);
      });
    });
  }

  function render() {
    const { missed } = renderStats(visible);
    if (printing) element(printing, '[data-print-scope]').hidden = !filtering && mode === 'all';
    if (review && redo) {
      element(document, '[data-review-intro]').hidden = !visible.length;
      element(root, '[data-review-empty]').hidden = visible.length > 0 || unavailable;
      progress.hidden = !visible.length && !unavailable;
      element(root, '[data-review-done]').hidden = !visible.length || missed > 0;
      redo.hidden = !missed || missed === visible.length;
      redo.disabled = !missed;
    }
    if (retry) {
      retry.hidden = !filtering && !missed;
      retry.textContent = filtering ? retry.dataset.all! : `${label} (${missed})`;
    }
    if (resume) {
      const first = visible.find((id) => !results[id]);
      resume.hidden = !first || !visible.some((id) => results[id]);
      if (first) resume.hash = first;
    }
  }

  // Freeze a review round while the student reads feedback. Only rebuild it
  // when they request a fresh attempt or arrive on the review page.
  function show(missedOnly: boolean) {
    filtering = missedOnly;
    modes?.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
    visible = [];
    for (const question of questions) {
      question.hidden = (mode !== 'all' && question.dataset.kind !== mode)
        || (missedOnly && results[question.id] !== 'missed');
      if (!question.hidden) visible.push(question.id);
    }
    let number = 0;
    for (const question of questions) {
      if (question.hidden) continue;
      if (missedOnly) resetQuestion(question);
      element(question, '[data-number]').textContent = String(++number);
      const link = element<HTMLAnchorElement>(question, '[data-continue]');
      const next = visible[number];
      link.hash = next ?? 'quiz-results';
      link.textContent = next ? link.dataset.next + ' ↓' : link.dataset.results + ' ↑';
    }
    render();
  }

  for (const question of questions) {
    element(question, '[data-controls]').hidden = false;
    const fill = question.querySelector<HTMLInputElement>('[data-fill]');
    question.addEventListener('input', () => clearFeedback(question));
    fill?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        element(question, '[data-check]').click();
      }
    });
    element(question, '[data-reset]').addEventListener('click', () => resetQuestion(question));
    element(question, '[data-check]').addEventListener('click', () => {
      const selected = question.querySelector<HTMLInputElement>('input:checked');
      const feedback = element(question, '[data-feedback]');
      const response = fill ? normalise(fill.value) : selected?.value;
      if (!response) {
        fill?.focus();
        feedback.textContent = question.dataset.choose!;
        return;
      }
      const ok = fill
        ? (JSON.parse(fill.dataset.accepted!) as string[]).some((answer) => normalise(answer) === response)
        : response === question.dataset.answer;
      question.classList.toggle('is-correct', ok);
      question.classList.toggle('is-incorrect', !ok);
      feedback.textContent = ok ? question.dataset.correctText! : question.dataset.incorrectText!;
      element(question, '[data-explain]').hidden = false;
      const current = unavailable ? results : readResults();
      save({ ...current, [question.id]: ok ? 'correct' : 'missed' });
      render();
    });
  }
  retry?.addEventListener('click', () => show(!filtering));
  redo?.addEventListener('click', () => {
    show(true);
    questions.find((q) => !q.hidden)?.querySelector('input')?.focus();
  });
  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (!review && allIds.includes(id) && !visible.includes(id)) {
      mode = 'all';
      show(false);
      document.getElementById(id)?.scrollIntoView();
    }
  });
  show(review);
  return () => {
    // Another tab may have cleared the record or corrected an answer.
    for (const question of questions) {
      if ((question.classList.contains('is-correct') && results[question.id] !== 'correct') ||
          (question.classList.contains('is-incorrect') && results[question.id] !== 'missed')) {
        resetQuestion(question);
      }
    }
    if (review && (!visible.length || visible.some((id) => !results[id]))) show(true);
    else render();
  };
}

const overview = document.querySelector<HTMLElement>('[data-dashboard]');
const block = document.querySelector<HTMLElement>('[data-quiz]');
const refresh = overview ? dashboard(overview) : block && quiz(block);
function sync() {
  if (unavailable) return;
  results = readResults();
  refresh?.();
}
window.addEventListener('pageshow', (event) => { if (event.persisted) sync(); });
window.addEventListener('storage', (event) => { if (event.key === key || event.key === null) sync(); });
