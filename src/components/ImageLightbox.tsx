"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface ImageLightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const STEP = 0.2;

function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(scale.toFixed(2))));
}

const BUTTON_CLASS =
  "px-3 py-1 rounded bg-white/10 hover:bg-white/20 border border-white/30 text-sm";

/**
 * Fullscreen image viewer on a native modal <dialog>: the browser keeps focus
 * inside and handles Escape.
 */
export default function ImageLightbox({ src, alt, onClose }: ImageLightboxProps) {
  const t = useTranslations("common");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scale, setScale] = useState(MIN_SCALE);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });

  function zoomBy(delta: number) {
    setScale((s) => clampScale(s + delta));
  }

  function resetView() {
    setScale(MIN_SCALE);
    setTranslate({ x: 0, y: 0 });
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    dialog.showModal();

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    // React's onWheel is passive and cannot stop the page from scrolling.
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomBy(e.deltaY > 0 ? -STEP : STEP);
    };
    dialog.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      dialog.removeEventListener("wheel", onWheel);
      root.style.overflow = previousOverflow;
      dialog.close();
      // The dialog is already out of the DOM here, so restore focus by hand.
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "+" || e.key === "=") zoomBy(STEP);
    if (e.key === "-" || e.key === "_") zoomBy(-STEP);
    if (e.key === "0") resetView();
  }

  function startDrag(e: React.MouseEvent | React.TouchEvent) {
    const point = "touches" in e ? e.touches[0] : e;
    dragRef.current = {
      active: true,
      startX: point.clientX,
      startY: point.clientY,
      baseX: translate.x,
      baseY: translate.y,
    };
  }

  function onMove(e: React.MouseEvent | React.TouchEvent) {
    const drag = dragRef.current;
    if (!drag.active || scale === MIN_SCALE) return;
    const point = "touches" in e ? e.touches[0] : e;
    setTranslate({
      x: drag.baseX + point.clientX - drag.startX,
      y: drag.baseY + point.clientY - drag.startY,
    });
  }

  function endDrag() {
    dragRef.current.active = false;
  }

  // At 1x there is nothing to pan, so always show the image centered.
  const offset = scale === MIN_SCALE ? { x: 0, y: 0 } : translate;

  return (
    <dialog
      ref={dialogRef}
      aria-label={alt}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/90 p-4 text-white open:flex open:items-center open:justify-center"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={onClose}
      onKeyDown={onKeyDown}
    >
      <div
        className="absolute right-3 top-3 z-10 flex flex-wrap justify-end gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className={BUTTON_CLASS}
        >
          {t("openOriginal")}
        </a>
        <button
          type="button"
          aria-label={t("zoomOut")}
          className={BUTTON_CLASS}
          onClick={() => zoomBy(-STEP)}
        >
          −
        </button>
        <button
          type="button"
          aria-label={t("resetZoom")}
          className={BUTTON_CLASS}
          onClick={resetView}
        >
          {Math.round(scale * 100)}%
        </button>
        <button
          type="button"
          aria-label={t("zoomIn")}
          className={BUTTON_CLASS}
          onClick={() => zoomBy(STEP)}
        >
          +
        </button>
        <button type="button" className={BUTTON_CLASS} onClick={onClose}>
          {t("close")}
        </button>
      </div>

      <div
        className="relative h-[85vh] w-auto max-w-[95vw] cursor-grab touch-none overflow-hidden active:cursor-grabbing"
        onMouseDown={startDrag}
        onTouchStart={startDrag}
        onMouseMove={onMove}
        onTouchMove={onMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchEnd={endDrag}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transformOrigin: "center center",
          }}
          className="transition-transform will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1200}
            className="h-[85vh] w-auto max-w-[95vw] select-none object-contain"
            draggable={false}
            priority
          />
        </div>
      </div>
    </dialog>
  );
}
