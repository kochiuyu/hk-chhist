// Coordinates are in the original projected map. A zoom changes only the
// visible rectangle, keeping territory, route and city layers registered.
export function mapViewport(root: HTMLElement, svg: SVGSVGElement) {
  const control = (name: string) => root.querySelector<HTMLButtonElement>('[data-map-' + name + ']')!;
  const full = svg.getAttribute('viewBox')!.split(/\s+/).map(Number);
  const [x, y, width, height] = full;
  let [left, top, w, h] = full;
  let scale = 1;
  let cx = x + width / 2;
  let cy = y + height / 2;
  const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

  function update(zoom: number, centerX: number, centerY: number) {
    scale = clamp(zoom, 1, 5);
    const vw = w / scale;
    const vh = h / scale;
    cx = scale === 1 ? left + w / 2 : clamp(centerX, x + vw / 2, x + width - vw / 2);
    cy = scale === 1 ? top + h / 2 : clamp(centerY, y + vh / 2, y + height - vh / 2);
    svg.setAttribute('viewBox', [cx - vw / 2, cy - vh / 2, vw, vh].join(' '));
    svg.classList.toggle('zoomed', scale > 1);
    control('in').disabled = scale >= 5;
    control('out').disabled = scale <= 1;
    control('fit').textContent = Math.round(scale * 100) + '%';
  }

  function setFrame(frame: number[]) {
    [left, top, w, h] = frame;
    update(scale, cx, cy);
  }
  const reset = () => update(1, 0, 0);
  control('fit').addEventListener('click', reset);
  control('in').addEventListener('click', () => update(scale * 1.5, cx, cy));
  control('out').addEventListener('click', () => update(scale / 1.5, cx, cy));
  svg.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = 0.16 / scale;
    switch (event.key) {
      case '=': case '+': control('in').click(); break;
      case '-': control('out').click(); break;
      case '0': reset(); break;
      case 'ArrowLeft': if (scale === 1) return; update(scale, cx - w * step, cy); break;
      case 'ArrowRight': if (scale === 1) return; update(scale, cx + w * step, cy); break;
      case 'ArrowUp': if (scale === 1) return; update(scale, cx, cy - h * step); break;
      case 'ArrowDown': if (scale === 1) return; update(scale, cx, cy + h * step); break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
  });

  const pointers = new Map<number, PointerEvent>();
  function geometry() {
    const [a, b = a] = pointers.values();
    const frame = svg.getBoundingClientRect();
    return {
      dx: (a.clientX + b.clientX) / 2 - (frame.left + frame.width / 2),
      dy: (a.clientY + b.clientY) / 2 - (frame.top + frame.height / 2),
      distance: Math.max(10, Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)),
      units: Math.max(w / frame.width, h / frame.height),
    };
  }
  function begin() {
    const { dx, dy, distance, units } = geometry();
    return { dx, dy, distance, scale, x: cx + dx * units / scale, y: cy + dy * units / scale };
  }
  let gesture: ReturnType<typeof begin>;
  let moved = false;
  svg.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    pointers.set(event.pointerId, event);
    gesture = begin();
    moved = pointers.size === 2;
    if (moved) for (const id of pointers.keys()) svg.setPointerCapture(id);
  });
  svg.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, event);
    const { dx, dy, distance, units } = geometry();
    if (!moved) {
      if (scale === 1 || Math.hypot(dx - gesture.dx, dy - gesture.dy) < 5) return;
      svg.setPointerCapture(event.pointerId);
      moved = true;
    }
    const zoom = clamp(gesture.scale * distance / gesture.distance, 1, 5);
    update(zoom, gesture.x - dx * units / zoom, gesture.y - dy * units / zoom);
  });
  function release(event: PointerEvent) {
    if (pointers.delete(event.pointerId) && pointers.size) gesture = begin();
  }
  svg.addEventListener('pointercancel', release);
  svg.addEventListener('pointerup', release);
  svg.addEventListener('pointerleave', release);
  // A touch can transfer implicit capture from a region to its parent SVG.
  svg.addEventListener('lostpointercapture', event => {
    if (event.target === svg) release(event);
  });
  svg.addEventListener('click', event => {
    if (moved && event.detail) event.stopPropagation();
  }, true);

  root.querySelectorAll<HTMLInputElement>('[data-map-layer]').forEach(input => {
    input.addEventListener('change', () => {
      svg.classList.toggle('hide-' + input.dataset.mapLayer, !input.checked);
    });
  });
  return { setFrame, reset, locate: (x: number, y: number) => update(Math.max(2, scale), x, y) };
}
