import type { DiagramPayload } from '../components/InstitutionalDiagram.astro';
import { studyReader } from './study-reader';
import { diagramViewport } from './diagram-viewport';
import {
  applyAutoAdvanceState,
  audioOf,
  readAutoAdvance,
  seekPlayerToCue,
  shouldSeekFromVisual,
  type CueChangeDetail,
} from './narration-sync';

function boot(root: HTMLElement) {
  const get = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const { nodes, edges, modes, ui } = JSON.parse(get('[data-diagram-payload]').textContent!) as DiagramPayload;
  const byId = new Map(nodes.map(n => [n.id, n]));
  const steps = modes.flatMap(mode => mode.steps.map((step, index) => ({ mode, step, index })));
  const reader = studyReader(root, stop);
  const viewport = diagramViewport(root);
  const prev = get<HTMLButtonElement>('[data-diagram-prev]');
  const next = get<HTMLButtonElement>('[data-diagram-next]');
  const play = get('[data-diagram-play]');
  const speed = get<HTMLSelectElement>('[data-diagram-speed]');
  const chooser = get<HTMLSelectElement>('[data-study-jump]');
  const list = get('[data-step-scrubber]');
  const card = get('[data-inspect-card]');
  const highlights = get('[data-highlight-list]');
  const connections = get('[data-arrows-list]');
  const task = get('[data-diagram-practice]');
  const practice = get('[data-practice-toggle]');
  const boxes = Array.from(root.querySelectorAll<SVGGElement>('[data-node]'));
  const arrows = Array.from(root.querySelectorAll<SVGGElement>('[data-edge], [data-edge-label]'));
  const share = get('[data-diagram-share]');
  const status = get('[data-share-status]');
  const manual = get<HTMLInputElement>('[data-share-url]');
  const last = steps.length - 1;
  let position = 0;
  let savedPosition = 0;
  let timer: number | undefined;
  let applyingCue = false;
  const narration = root.querySelector<HTMLElement>('[data-narration-player][data-narration-section="diagrams"]');

  function transport() {
    play.textContent = timer ? ui.pause : position === last ? ui.replay : ui.play;
    play.setAttribute('aria-pressed', String(!!timer));
    prev.disabled = position === 0;
    next.disabled = position === last;
  }
  function stop() {
    window.clearInterval(timer);
    timer = undefined;
    transport();
  }
  function link(id: string, label: string) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary node-link';
    button.dataset.inspect = id;
    button.textContent = label;
    button.addEventListener('click', () => inspect(id));
    return button;
  }
  function select(id?: string) {
    for (const box of boxes) box.setAttribute('aria-pressed', String(id === box.dataset.node));
    for (const btn of highlights.querySelectorAll<HTMLElement>('button')) {
      btn.setAttribute('aria-pressed', String(id === btn.dataset.inspect));
    }
    card.hidden = !id;
  }
  function inspect(id: string) {
    stop();
    const node = byId.get(id)!;
    const box = boxes.find(b => b.dataset.node === id)!;
    const step = steps[position].step;
    select(id);
    viewport.reveal(box);
    get('[data-inspect-title]').textContent = node.label;
    get('[data-inspect-body]').textContent = node.note;
    connections.replaceChildren();
    // Keep the arrow's original direction even if exploring from its destination.
    for (const edge of edges) {
      if (!step.visibleEdges.includes(edge.id) || (edge.from !== id && edge.to !== id)) continue;
      const other = edge.from === id ? edge.to : edge.from;
      if (!step.visibleNodes.includes(other)) continue;
      const text = [byId.get(edge.from)!.label, edge.label, byId.get(edge.to)!.label].filter(Boolean).join(' → ');
      connections.append(link(other, text));
    }
    get('[data-connections]').hidden = !connections.childElementCount;
    reader.start();
  }
  for (const box of boxes) {
    box.addEventListener('click', () => inspect(box.dataset.node!));
    box.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        inspect(box.dataset.node!);
      }
    });
  }
  get('[data-inspect-close]').addEventListener('click', () => {
    const selected = boxes.find(b => b.getAttribute('aria-pressed') === 'true');
    select();
    reader.start();
    selected?.focus({ preventScroll: true });
  });

  // A single sequence spans all sections, including those with just one step.
  const buttons = steps.map(({ step }, i) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-chip';
    button.textContent = (i + 1) + '. ' + step.label.replace(/^\d+[.、]\s*/, '');
    button.addEventListener('click', () => jump(i));
    li.append(button);
    list.append(li);
    return button;
  });
  function render(i: number) {
    position = Math.min(last, Math.max(0, i));
    const { mode, step, index } = steps[position];
    root.dataset.mode = mode.id;
    root.dataset.step = String(index);
    root.dataset.stage = String(position + 1);
    status.textContent = '';
    manual.hidden = true;
    share.textContent = task.hidden ? ui.shareStep : ui.shareTask;
    get('[data-diagram-count]').textContent = ui.progress.replace('{i}', String(position + 1)).replace('{n}', String(steps.length));
    get<HTMLProgressElement>('[data-diagram-progress]').value = position + 1;
    get('[data-step-label]').textContent = step.label.replace(/^\d+[.、]\s*/, '');
    get('[data-step-cue]').textContent = step.cue;
    get('[data-step-summary]').textContent = step.summary;
    get('[data-step-takeaway]').textContent = step.takeaway;
    chooser.selectedIndex = position;
    chooser.disabled = !task.hidden;
    for (const box of boxes) {
      const id = box.dataset.node!;
      const visible = step.visibleNodes.includes(id);
      box.classList.toggle('is-off', !visible);
      box.classList.toggle('is-hot', step.highlightNodes.includes(id));
      box.setAttribute('tabindex', visible ? '0' : '-1');
      box.setAttribute('aria-hidden', String(!visible));
    }
    for (const arrow of arrows) {
      const id = arrow.dataset.edge || arrow.dataset.edgeLabel!;
      arrow.classList.toggle('is-off', !step.visibleEdges.includes(id));
      arrow.classList.toggle('is-hot', step.highlightEdges.includes(id));
    }
    buttons.forEach((btn, j) => {
      if (j === position) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });
    if (list.scrollWidth > list.clientWidth) {
      const active = buttons[position];
      list.scrollLeft += active.getBoundingClientRect().left - list.getBoundingClientRect().left
        - (list.clientWidth - active.offsetWidth) / 2;
    }
    highlights.replaceChildren(...step.highlightNodes.map(id => link(id, byId.get(id)!.label)));
    select();
    transport();
    reader.start();
    viewport.follow();
  }

  function maybeSeekDiagramAudio(i: number) {
    if (applyingCue || !narration || !shouldSeekFromVisual(narration)) return;
    seekPlayerToCue(narration, i);
  }
  function jump(i: number, source: 'user' | 'audio' = 'user') {
    stop();
    render(i);
    if (source === 'user') maybeSeekDiagramAudio(position);
  }
  function applyDiagramCue(detail: CueChangeDetail) {
    if (!readAutoAdvance() || !task.hidden) return;
    if (narration?.dataset.seekLock === '1') return;
    const next = detail.kind === 'intro' || detail.index < 0 ? 0 : detail.index;
    if (next === position) return;
    applyingCue = true;
    jump(next, 'audio');
    applyingCue = false;
  }
  chooser.addEventListener('change', () => jump(chooser.selectedIndex));
  prev.addEventListener('click', () => jump(position - 1));
  next.addEventListener('click', () => jump(position + 1));
  get('[data-diagram-reset]').addEventListener('click', () => { jump(0); viewport.reset(); });
  function start() {
    if (narration) audioOf(narration)?.pause();
    if (position === last) render(0);
    select();
    reader.start();
    timer = window.setInterval(() => {
      render(position + 1);
      if (position === last) stop();
    }, Number(speed.value) * 1000);
    transport();
  }
  play.addEventListener('click', () => timer ? stop() : start());
  speed.addEventListener('change', () => { if (timer) { stop(); start(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', stop);
  root.addEventListener('diagram:pause', stop);

  function setPractice(open: boolean) {
    if (open) savedPosition = position;
    viewport.practice(open);
    root.classList.toggle('practising', open);
    practice.textContent = open ? ui.back : ui.practice;
    practice.setAttribute('aria-expanded', String(open));
    task.hidden = !open;
    jump(open ? steps.findIndex(s => s.mode.id === task.dataset.taskMode && s.step.id === task.dataset.taskStep) : savedPosition);
  }
  practice.addEventListener('click', () => {
    setPractice(task.hidden);
  });

  // Share only a diagram and stage. Never include the student's choices or writing.
  share.addEventListener('click', async () => {
    stop();
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('stage', task.hidden ? String(position + 1) : 'practice');
    url.hash = root.id;
    try {
      await navigator.clipboard.writeText(url.href);
      status.textContent = ui.copied;
      manual.hidden = true;
    } catch {
      status.textContent = ui.manual;
      manual.hidden = false;
      manual.value = url.href;
      reader.reveal(manual);
      manual.select();
    }
  });

  const dialog = get<HTMLDialogElement>('[data-diagram-dialog]');
  const expand = get('[data-diagram-expand]');
  const player = get('[data-diagram-player]');
  expand.addEventListener('click', () => {
    if (dialog.open) return dialog.close();
    dialog.append(player);
    expand.textContent = ui.exit;
    dialog.showModal();
    dialog.scrollTop = 0;
    expand.focus({ preventScroll: true });
  });
  dialog.addEventListener('close', () => {
    root.prepend(player);
    expand.textContent = ui.expand;
    expand.focus({ preventScroll: true });
  });

  if (narration) {
    applyAutoAdvanceState(root);
    narration.addEventListener('narration:cuechange', (event) => {
      const detail = (event as CustomEvent<CueChangeDetail>).detail;
      if (detail) applyDiagramCue(detail);
    });
    narration.addEventListener('play', () => stop(), true);
    document.addEventListener('narration:autoadvance', (event) => {
      const on = (event as CustomEvent<{ on: boolean }>).detail?.on;
      if (!on || !narration) return;
      const audio = audioOf(narration);
      if (!audio || (audio.paused && audio.currentTime <= 0.05)) return;
      const raw = narration.dataset.activeCue ?? '';
      const [kind, indexText] = raw.split(':');
      const index = Number(indexText);
      if (!Number.isInteger(index)) return;
      applyDiagramCue({
        cue: { index, start: audio.currentTime, end: audio.currentTime, kind: kind === 'intro' ? 'intro' : 'step' },
        index,
        kind: kind === 'intro' ? 'intro' : 'step',
        currentTime: audio.currentTime,
        playing: !audio.paused,
      });
    });
  }

  const stage = location.hash === '#' + root.id ? new URLSearchParams(location.search).get('stage') : null;
  const i = Number(stage ?? root.dataset.initialStage) - 1;
  if (stage === 'practice') setPractice(true);
  else jump(Number.isInteger(i) && i >= 0 && i <= last ? i : 0, 'audio');
  root.dataset.ready = 'true';
}

// Only activate the currently displayed diagram in the library. Switching
// panels pauses playback but keeps each diagram's place and practice answers.
export function mountDiagrams() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-inst-diagram]')) {
    const panel = root.closest<HTMLElement>('[data-diagram-panel]');
    function sync() {
      if (panel?.hidden) root.dispatchEvent(new Event('diagram:pause'));
      else if (!root.dataset.ready) boot(root);
    }
    if (panel) new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    sync();
  }
}
