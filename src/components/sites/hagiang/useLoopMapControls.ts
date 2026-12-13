"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type Anchor = { x: number; y: number; screenX: number; screenY: number };
const ratio = 1300 / 1200;
const minimum = .25;
const maximum = 3;

export function useLoopMapControls() {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [baseWidth, setBaseWidth] = useState(780);
  const [zoom, setZoom] = useState(1);
  const zoomRef = useRef(1);
  const baseRef = useRef(780);
  const pending = useRef<Anchor | null>(null);

  const placeAnchor = useCallback((anchor: Anchor, level: number) => {
    const box = viewport.current;
    if (!box) return;
    const nextWidth = baseRef.current * level;
    box.scrollTo({
      left: anchor.x * nextWidth + Math.max(0, (box.clientWidth - nextWidth) / 2) - anchor.screenX,
      top: anchor.y * nextWidth * ratio + Math.max(0, (box.clientHeight - nextWidth * ratio) / 2) - anchor.screenY,
      behavior: "instant",
    });
  }, []);

  const anchorAt = useCallback((clientX?: number, clientY?: number): Anchor | null => {
    const box = viewport.current, art = canvas.current;
    if (!box || !art) return null;
    const view = box.getBoundingClientRect(), rect = art.getBoundingClientRect();
    const screenX = clientX === undefined ? box.clientWidth / 2 : clientX - view.left;
    const screenY = clientY === undefined ? box.clientHeight / 2 : clientY - view.top;
    return { x: (view.left + screenX - rect.left) / rect.width, y: (view.top + screenY - rect.top) / rect.height, screenX, screenY };
  }, []);

  const zoomTo = useCallback((level: number, anchor?: Anchor | null) => {
    const target = anchor || anchorAt();
    if (!target) return;
    const next = Math.max(minimum, Math.min(maximum, level));
    pending.current = target;
    if (next === zoomRef.current) { placeAnchor(target, next); pending.current = null; }
    else { zoomRef.current = next; setZoom(next); }
  }, [anchorAt, placeAnchor]);

  const fit = useCallback(() => {
    const box = viewport.current;
    if (!box) return;
    zoomTo(Math.min(box.clientWidth / baseRef.current, box.clientHeight / (baseRef.current * ratio)) * .92,
      { x: .5, y: .5, screenX: box.clientWidth / 2, screenY: box.clientHeight / 2 });
  }, [zoomTo]);

  const changeZoom = useCallback((step: number) => zoomTo(zoomRef.current * Math.pow(1.25, step)), [zoomTo]);

  const centerOn = useCallback((x: number, y: number) => {
    const box = viewport.current;
    if (!box) return;
    zoomTo(Math.max(.85, zoomRef.current), { x, y, screenX: box.clientWidth / 2, screenY: box.clientHeight / 2 });
  }, [zoomTo]);

  useLayoutEffect(() => {
    if (pending.current) { placeAnchor(pending.current, zoom); pending.current = null; }
    else if (viewport.current) viewport.current.scrollTop = viewport.current.scrollHeight;
  }, [baseWidth, zoom, placeAnchor]);

  useEffect(() => {
    const box = viewport.current;
    if (!box) return;
    let measured = false;
    const observer = new ResizeObserver(() => {
      const next = Math.max(780, box.clientWidth);
      const firstMeasurement = !measured;
      if (firstMeasurement) {
        measured = true;
        if (matchMedia("(max-width: 767px)").matches) fit();
      }
      if (next === baseRef.current) return;
      if (!firstMeasurement) pending.current = anchorAt();
      baseRef.current = next; setBaseWidth(next); measured = true;
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [anchorAt, fit]);

  useEffect(() => {
    const box = viewport.current;
    if (!box) return;
    const pointers = new Map<number, { x: number; y: number }>();
    let drag: { id: number; x: number; y: number; left: number; top: number } | null = null;
    let pinch: { distance: number; zoom: number; anchor: Anchor } | null = null;
    let moved = false, suppressUntil = 0;
    const midpoint = () => {
      const [a, b] = [...pointers.values()];
      return a && b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) } : null;
    };
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 1) {
        moved = false; drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: box.scrollLeft, top: box.scrollTop };
      } else if (pointers.size === 2) {
        const mid = midpoint(), anchor = mid && anchorAt(mid.x, mid.y);
        if (mid && anchor) { pinch = { distance: Math.max(1, mid.distance), zoom: zoomRef.current, anchor }; moved = true; }
      }
    };
    const move = (event: PointerEvent) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size >= 2 && pinch) {
        event.preventDefault();
        const mid = midpoint(), rect = box.getBoundingClientRect();
        if (mid) zoomTo(pinch.zoom * mid.distance / pinch.distance, { ...pinch.anchor, screenX: mid.x - rect.left, screenY: mid.y - rect.top });
      } else if (drag) {
        const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
        if (!moved && Math.hypot(dx, dy) <= 5) return;
        moved = true; event.preventDefault(); box.setAttribute("data-dragging", "true");
        if (!box.hasPointerCapture(event.pointerId)) box.setPointerCapture(event.pointerId);
        box.scrollTo({ left: drag.left - dx, top: drag.top - dy, behavior: "instant" });
      }
    };
    const up = (event: PointerEvent) => {
      if (!pointers.delete(event.pointerId)) return;
      if (moved) suppressUntil = performance.now() + 300;
      if (box.hasPointerCapture(event.pointerId)) box.releasePointerCapture(event.pointerId);
      pinch = null;
      const remaining = [...pointers.entries()][0];
      drag = remaining ? { id: remaining[0], x: remaining[1].x, y: remaining[1].y, left: box.scrollLeft, top: box.scrollTop } : null;
      if (!pointers.size) box.removeAttribute("data-dragging");
    };
    const cancel = () => { pointers.clear(); drag = null; pinch = null; box.removeAttribute("data-dragging"); };
    const click = (event: MouseEvent) => {
      if (performance.now() < suppressUntil) { event.preventDefault(); event.stopPropagation(); }
    };
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? box.clientHeight : 1);
      zoomTo(zoomRef.current * Math.exp(-Math.max(-200, Math.min(200, delta)) * .0025), anchorAt(event.clientX, event.clientY));
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.target !== box) return;
      if (event.key === "+" || event.key === "=") { event.preventDefault(); changeZoom(1); }
      else if (event.key === "-") { event.preventDefault(); changeZoom(-1); }
      else if (event.key === "0" || event.key === "Home") { event.preventDefault(); fit(); }
    };
    box.addEventListener("pointerdown", down); box.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up, true); window.addEventListener("pointercancel", up, true); window.addEventListener("blur", cancel);
    box.addEventListener("click", click, true); box.addEventListener("wheel", wheel, { passive: false }); box.addEventListener("keydown", keyboard);
    return () => {
      box.removeEventListener("pointerdown", down); box.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up, true); window.removeEventListener("pointercancel", up, true); window.removeEventListener("blur", cancel);
      box.removeEventListener("click", click, true); box.removeEventListener("wheel", wheel); box.removeEventListener("keydown", keyboard);
    };
  }, [anchorAt, changeZoom, fit, zoomTo]);

  return { viewport, canvas, canvasWidth: baseWidth * zoom, zoom, changeZoom, fit, centerOn };
}
