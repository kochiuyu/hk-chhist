// The SVG stays at its natural aspect ratio. Scrolling the containing frame
// keeps text, connectors, keyboard focus and hit targets on the same scale.
export function diagramViewport(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>('[data-diagram-svg]')!;
  const frame = svg.parentElement!;
  const box = svg.viewBox.baseVal;
  const plus = root.querySelector<HTMLButtonElement>('[data-diagram-in]')!;
  const minus = root.querySelector<HTMLButtonElement>('[data-diagram-out]')!;
  const percent = root.querySelector<HTMLElement>('[data-diagram-percent]')!;
  const fit = root.querySelector<HTMLButtonElement>('[data-diagram-fit]')!;
  const focus = root.querySelector<HTMLButtonElement>('[data-diagram-focus]')!;
  type Mode = 'read' | 'fit' | 'focus' | 'manual';
  let mode: Mode = 'read';
  let scale = 1;
  const origin = () => ({ x: frame.clientWidth / 2, y: frame.clientHeight / 2 });
  // At 100% the whole sheet fits, even when height is the limiting axis.
  const fitWidth = () => Math.min(frame.clientWidth, frame.clientHeight * box.width / box.height);
  type Point = { x: number; y: number };
  function pointAt(p: Point) {
    // Account for the margins centring a smaller sheet inside the frame.
    const rect = svg.getBoundingClientRect();
    const outer = frame.getBoundingClientRect();
    return {
      x: (outer.left + frame.clientLeft + p.x - rect.left) / rect.width,
      y: (outer.top + frame.clientTop + p.y - rect.top) / rect.height,
    };
  }
  function center(point: Point, at = origin()) {
    const rect = svg.getBoundingClientRect();
    frame.scrollTo(point.x * rect.width - at.x, point.y * rect.height - at.y);
  }

  function draw(factor: number) {
    scale = Math.max(1, Math.min(5, factor));
    svg.style.width = (fitWidth() * scale) + 'px';
    percent.textContent = Math.round(scale * 100) + '%';
    plus.disabled = scale >= 5;
    minus.disabled = scale <= 1;
    focus.setAttribute('aria-pressed', String(mode === 'focus'));
    frame.classList.toggle('zoomed', scale > 1);
    frame.classList.toggle('fitted', scale === 1 && mode !== 'focus');
  }

  function target() {
    const boxes = Array.from(svg.querySelectorAll<SVGRectElement>('.diagram-node.is-hot .node-card'), el => el.getBBox());
    const x = Math.min(...boxes.map(b => b.x));
    const y = Math.min(...boxes.map(b => b.y));
    const width = Math.max(...boxes.map(b => b.x + b.width)) - x;
    const height = Math.max(...boxes.map(b => b.y + b.height)) - y;
    return { x: (x + width / 2) / box.width, y: (y + height / 2) / box.height, width, height };
  }

  function follow() {
    const width = fitWidth();
    if (!width) return;
    const area = target();
    if (mode === 'read') draw(768 / width);
    else if (mode === 'fit') draw(1);
    else if (mode === 'focus') {
      const ratio = Math.min(frame.clientWidth / (area.width + 64), frame.clientHeight / (area.height + 64));
      draw(Math.min(ratio * box.width, 1850) / width);
    } else draw(scale);
    center(area);
  }
  function zoom(factor: number) {
    const point = pointAt(origin());
    mode = 'manual';
    draw(factor);
    center(point);
  }
  function reset() { mode = 'read'; follow(); }
  plus.addEventListener('click', () => zoom(scale * 1.4));
  minus.addEventListener('click', () => zoom(scale / 1.4));
  fit.addEventListener('click', () => { mode = 'fit'; follow(); });
  focus.addEventListener('click', () => { mode = mode === 'focus' ? 'read' : 'focus'; follow(); });
  new ResizeObserver(follow).observe(frame);

  function reveal(el: SVGGElement) {
    const b = el.getBBox();
    center({ x: (b.x + b.width / 2) / box.width, y: (b.y + b.height / 2) / box.height });
  }
  frame.addEventListener('focusin', e => {
    if (e.target instanceof SVGGElement && e.target.matches(':focus-visible')) reveal(e.target);
  });
  frame.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    switch (e.key) {
      case '+': case '=': plus.click(); break;
      case '-': minus.click(); break;
      case '0': fit.click(); break;
      case 'ArrowLeft': frame.scrollBy(-64, 0); break;
      case 'ArrowRight': frame.scrollBy(64, 0); break;
      case 'ArrowDown': frame.scrollBy(0, 64); break;
      case 'ArrowUp': frame.scrollBy(0, -64); break;
      default: return;
    }
    e.preventDefault();
  });

  // Use native one-finger scrolling. A pinch keeps the content under the
  // fingers anchored to the midpoint as the distance changes.
  function pinchGeometry(touches: TouchList) {
    const [a, b] = touches;
    const rect = frame.getBoundingClientRect();
    const mid = {
      x: (a.clientX + b.clientX) / 2 - rect.left - frame.clientLeft,
      y: (a.clientY + b.clientY) / 2 - rect.top - frame.clientTop,
    };
    return { mid, distance: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)) };
  }
  let pinch: { point: Point; ratio: number } | undefined;
  frame.addEventListener('touchstart', e => {
    if (e.touches.length !== 2) return;
    const { mid, distance } = pinchGeometry(e.touches);
    pinch = { point: pointAt(mid), ratio: scale / distance };
  }, { passive: true });
  frame.addEventListener('touchmove', e => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const { mid, distance } = pinchGeometry(e.touches);
    mode = 'manual';
    draw(pinch.ratio * distance);
    center(pinch.point, mid);
  }, { passive: false });
  frame.addEventListener('touchend', () => { pinch = undefined; });
  frame.addEventListener('touchcancel', () => { pinch = undefined; });

  let start: { x: number; y: number; left: number; top: number } | undefined;
  let dragged = false;
  frame.addEventListener('pointerdown', e => {
    dragged = false;
    if (e.button !== 0 || e.pointerType === 'touch') return;
    start = { x: e.clientX, y: e.clientY, left: frame.scrollLeft, top: frame.scrollTop };
  });
  frame.addEventListener('pointermove', e => {
    if (!start || !(e.buttons & 1)) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!dragged && Math.hypot(dx, dy) < 5) return;
    if (!dragged) frame.setPointerCapture(e.pointerId);
    dragged = true;
    frame.scrollTo(start.left - dx, start.top - dy);
  });
  function release() { start = undefined; }
  frame.addEventListener('pointerup', release);
  frame.addEventListener('pointercancel', release);
  frame.addEventListener('pointerleave', release);
  frame.addEventListener('click', e => {
    if (dragged && e.detail) e.stopPropagation();
  }, true);

  // Start a question with all the evidence in view, then restore the
  // student's chosen zoom when they return to the guide.
  let saved: { mode: Mode; scale: number };
  function practice(open: boolean) {
    if (open) {
      saved = { mode, scale };
      mode = 'focus';
    } else {
      mode = saved.mode;
      scale = saved.scale;
    }
  }
  return { follow, reset, reveal, practice };
}
