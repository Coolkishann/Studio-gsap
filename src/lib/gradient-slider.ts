/**
 * React-scoped adaptation of clementgrellier/gradientslider (MIT).
 * Copyright (c) 2009 - 2025 Clement Grellier. See licenses/gradient-slider-MIT.md.
 */
export type RGB = [number, number, number];
export type Palette = [RGB, RGB];
const fallback: Palette = [[255, 107, 0], [255, 166, 77]];
export const wrap = (value: number, size: number) => ((value % size) + size) % size;

export function carouselPosition(index: number, scroll: number, step: number) {
  return index * step - scroll;
}

export function cardTransform(x: number, halfWidth: number, reducedMotion: boolean) {
  const norm = Math.max(-1, Math.min(1, x / Math.max(halfWidth, 1)));
  const depth = reducedMotion ? 0 : (1 - Math.abs(norm)) * 100;
  const angle = reducedMotion ? 0 : -norm * 28;
  const scale = reducedMotion ? 1 : 0.9 + (1 - Math.abs(norm)) * 0.1;
  return { depth, transform: `translate3d(calc(-50% + ${x}px), -50%, ${depth}px) rotateY(${angle}deg) scale(${scale})` };
}

// Saturation-weighted colour histogram, sampled from a small canvas.
export function paletteFromPixels(data: Uint8ClampedArray): Palette {
  const bins = Array.from({ length: 36 }, () => ({ weight: 0, r: 0, g: 0, b: 0 }));
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
    if (data[i + 3] < 100 || max < 35 || delta < 25) continue;
    let hue = max === r ? (g - b) / delta : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
    hue = wrap(hue * 60, 360);
    const weight = (delta / max) ** 2;
    const bin = bins[Math.floor(hue / 10)];
    bin.weight += weight; bin.r += r * weight; bin.g += g * weight; bin.b += b * weight;
  }
  const ranked = bins.map((bin, index) => ({ ...bin, index })).sort((a, b) => b.weight - a.weight);
  const primary = ranked[0];
  if (!primary.weight) return fallback;
  const secondary = ranked.find(bin => bin.weight && Math.min(Math.abs(bin.index - primary.index), 36 - Math.abs(bin.index - primary.index)) >= 3) || primary;
  const average = (bin: typeof primary): RGB => [Math.round(bin.r / bin.weight), Math.round(bin.g / bin.weight), Math.round(bin.b / bin.weight)];
  return [average(primary), average(secondary)];
}

function extractPalette(image: HTMLImageElement): Palette {
  if (!image.naturalWidth) return fallback;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 40; canvas.height = 40;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return fallback;
    context.drawImage(image, 0, 0, 40, 40);
    return paletteFromPixels(context.getImageData(0, 0, 40, 40).data);
  } catch { return fallback; }
}

export function createGradientSlider(stage: HTMLDivElement, canvas: HTMLCanvasElement | null, onActiveChange: (index: number) => void) {
  const cards = Array.from(stage.querySelectorAll<HTMLElement>("[data-gradient-card]"));
  const images = cards.map(card => card.querySelector("img"));
  const context = canvas?.getContext("2d");
  const palettes = cards.map(() => fallback);
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = mediaQuery.matches;
  let step = 320, scroll = 0, velocity = 0, active = -1, target: number | null = null;
  let pageDriven = false;
  let pointer: number | null = null, startX = 0, lastX = 0, lastPointerTime = 0, didDrag = false, suppressClick = false;
  let width = 0, height = 0, visible = false, frame = 0, previousTime = 0, lastDraw = 0, destroyed = false;
  let current: Palette = fallback.map(color => [...color]) as Palette;
  const maxScroll = () => Math.max(0, (cards.length - 1) * step);
  const clampScroll = (value: number) => Math.max(0, Math.min(maxScroll(), value));

  function draw(time: number, immediate = false) {
    if (!canvas || !context || (!immediate && time - lastDraw < 32)) return;
    lastDraw = time;
    const palette = palettes[Math.max(active, 0)];
    current = current.map((color, i) => color.map((channel, j) => immediate || reducedMotion ? palette[i][j] : channel + (palette[i][j] - channel) * 0.12) as RGB) as Palette;
    const w = canvas.width, h = canvas.height;
    context.clearRect(0, 0, w, h);
    const phase = reducedMotion ? 0 : time * 0.0002;
    for (let i = 0; i < 2; i++) {
      const x = w * (0.5 + Math.cos(phase + i * 2) * 0.2);
      const y = h * (0.5 + Math.sin(phase * 0.8 + i) * 0.12);
      const gradient = context.createRadialGradient(x, y, 0, x, y, Math.max(w, h) * 0.65);
      gradient.addColorStop(0, `rgba(${current[i].map(Math.round).join(",")},0.65)`);
      gradient.addColorStop(1, `rgba(${current[i].map(Math.round).join(",")},0)`);
      context.fillStyle = gradient;
      context.fillRect(0, 0, w, h);
    }
  }

  function render(time = performance.now()) {
    let closest = 0, distance = Infinity;
    cards.forEach((card, index) => {
      const x = carouselPosition(index, scroll, step);
      const { transform, depth } = cardTransform(x, width / 2, reducedMotion);
      card.style.transform = transform;
      card.style.zIndex = String(100 + Math.round(depth));
      card.style.visibility = Math.abs(x) > width / 2 + step ? "hidden" : "visible";
      card.style.opacity = String(Math.max(0.35, 1 - Math.abs(x) / Math.max(width, 1) * 0.5));
      if (Math.abs(x) < distance) { distance = Math.abs(x); closest = index; }
    });
    if (closest !== active) { active = closest; onActiveChange(active); }
    draw(time, reducedMotion);
  }

  function tick(time: number) {
    frame = 0;
    const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
    previousTime = time;
    if (pointer === null && !pageDriven) {
      if (target !== null) {
        scroll += (target - scroll) * (1 - Math.exp(-12 * delta));
        if (Math.abs(target - scroll) < 0.2) { scroll = target; target = null; }
      } else {
        scroll += velocity * delta;
        velocity *= Math.pow(0.9, delta * 60);
        if (Math.abs(velocity) < 15) { velocity = 0; target = Math.round(scroll / step) * step; }
      }
    }
    const bounded = clampScroll(scroll);
    if (bounded !== scroll) { scroll = bounded; velocity = 0; target = null; }
    render(time);
    start();
  }
  function start() {
    const needsFrame = Boolean(canvas) || velocity !== 0 || (target !== null && Math.abs(target - scroll) > 0.2);
    if (!frame && needsFrame && visible && !document.hidden && !reducedMotion && !destroyed) frame = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(frame); frame = 0; previousTime = 0; }
  function resize() {
    const previousStep = step;
    width = stage.clientWidth; height = stage.clientHeight;
    step = (cards[0]?.offsetWidth || 480) + 32;
    scroll = clampScroll(scroll / previousStep * step);
    target = null;
    if (canvas) {
      canvas.width = Math.max(1, Math.min(1000, Math.round(width * 0.75)));
      canvas.height = Math.max(1, Math.round(height * 0.75));
    }
    render();
  }
  function goTo(index: number) {
    pageDriven = false;
    velocity = 0;
    target = clampScroll(index * step);
    if (reducedMotion) { scroll = target; target = null; render(); }
    start();
  }
  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    pageDriven = false;
    pointer = event.pointerId; startX = event.clientX; lastX = event.clientX; lastPointerTime = performance.now(); velocity = 0; target = null;
    didDrag = false;
    suppressClick = false;
  }
  function pointerMove(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    if (!didDrag && Math.abs(event.clientX - startX) > 6) {
      didDrag = true;
      suppressClick = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    }
    if (!didDrag) return;
    const now = performance.now(), dx = event.clientX - lastX;
    scroll = clampScroll(scroll - dx);
    velocity = reducedMotion ? 0 : -dx / Math.max((now - lastPointerTime) / 1000, 0.016);
    lastX = event.clientX; lastPointerTime = now;
    render(now);
  }
  function pointerEnd(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    pointer = null;
    if (performance.now() - lastPointerTime > 100 || event.type === "pointercancel") velocity = 0;
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    stage.classList.remove("is-dragging");
    if (didDrag && reducedMotion) goTo(Math.round(scroll / step));
    didDrag = false;
    start();
  }
  function handleClickCapture(event: MouseEvent) {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }
  function wheel(event: WheelEvent) {
    // Vertical gestures always scroll the page. Only horizontal gestures move cards.
    if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const rawDelta = event.deltaX;
    const delta = rawDelta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
    if (!delta) return;
    const position = target ?? scroll;
    if ((delta < 0 && position <= 0) || (delta > 0 && position >= maxScroll())) return;
    pageDriven = false;
    event.preventDefault();
    if (reducedMotion) { goTo(active + Math.sign(delta)); return; }
    target = null; velocity += Math.max(-1500, Math.min(1500, delta * 12)); start();
  }
  function keyDown(event: KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    goTo(event.key === "Home" ? 0 : event.key === "End" ? cards.length - 1 : active + (event.key === "ArrowRight" ? 1 : -1));
  }
  function visibilityChange() { if (document.hidden) stop(); else start(); }
  function motionChange() { reducedMotion = mediaQuery.matches; if (reducedMotion) { stop(); goTo(active); } else start(); }
  const imageListeners = images.map((image, index) => {
    const loaded = () => { if (!destroyed && image) { palettes[index] = extractPalette(image); render(); } };
    image?.addEventListener("load", loaded); image?.addEventListener("error", loaded);
    if (image?.complete) loaded();
    return () => { image?.removeEventListener("load", loaded); image?.removeEventListener("error", loaded); };
  });
  stage.addEventListener("pointerdown", pointerDown);
  stage.addEventListener("pointermove", pointerMove);
  stage.addEventListener("pointerup", pointerEnd);
  stage.addEventListener("pointercancel", pointerEnd);
  stage.addEventListener("lostpointercapture", pointerEnd);
  stage.addEventListener("click", handleClickCapture, true);
  stage.addEventListener("wheel", wheel, { passive: false });
  stage.addEventListener("keydown", keyDown);
  document.addEventListener("visibilitychange", visibilityChange);
  mediaQuery.addEventListener("change", motionChange);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  const intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop(); });
  intersectionObserver.observe(stage);
  resize();

  return {
    setProgress(progress: number) {
      if (destroyed) return;
      pageDriven = true;
      stop();
      velocity = 0;
      target = null;
      scroll = clampScroll(Math.max(0, Math.min(1, progress)) * maxScroll());
      render();
    },
    destroy() {
      destroyed = true; stop(); resizeObserver.disconnect(); intersectionObserver.disconnect(); imageListeners.forEach(remove => remove());
      stage.removeEventListener("pointerdown", pointerDown); stage.removeEventListener("pointermove", pointerMove);
      stage.removeEventListener("pointerup", pointerEnd); stage.removeEventListener("pointercancel", pointerEnd); stage.removeEventListener("lostpointercapture", pointerEnd);
      stage.removeEventListener("click", handleClickCapture, true);
      stage.removeEventListener("wheel", wheel); stage.removeEventListener("keydown", keyDown);
      document.removeEventListener("visibilitychange", visibilityChange); mediaQuery.removeEventListener("change", motionChange);
    },
  };
}
