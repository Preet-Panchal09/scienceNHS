"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { GalleryItem } from "@/data/types";
import { getGalleryImageAlt } from "@/lib/gallery";

interface Infinite3DGalleryProps {
  slides: GalleryItem[];
  ariaLabel?: string;
}

interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ViewerState {
  index: number;
  initialIndex: number;
  origin: OriginRect;
}

interface DragState {
  pointerId: number;
  startX: number;
  startPosition: number;
  lastX: number;
  lastTime: number;
  velocity: number;
}

const Y_OFFSETS = [-24, 18, -6, 30, 4, -18] as const;
const WIDTH_FACTORS = [1, 0.84, 1.08, 0.9, 1.02, 0.88] as const;

function modulo(value: number, length: number) {
  return ((value % length) + length) % length;
}

function wrappedDistance(index: number, position: number, length: number) {
  if (length <= 1) return 0;

  let distance = modulo(index - position, length);
  if (distance > length / 2) distance -= length;
  return distance;
}

function imageAspectRatio(image: GalleryItem) {
  if (image.width && image.height) return image.width / image.height;
  if (image.aspect === "aspect-square") return 1;
  if (image.aspect === "aspect-video") return 16 / 9;

  const dimensions = image.aspect.match(/^aspect-\[(\d+)\/(\d+)\]$/);
  return dimensions ? Number(dimensions[1]) / Number(dimensions[2]) : 4 / 3;
}

function rectFrom(element: HTMLElement): OriginRect {
  const rect = element.getBoundingClientRect();
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
}

function ExpandedGalleryViewer({
  slides,
  state,
  onChange,
  onClose,
}: {
  slides: GalleryItem[];
  state: ViewerState;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const transformRef = useRef("none");
  const closingRef = useRef(false);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === "undefined" ? 1440 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
  }));

  const slide = slides[state.index];
  const ratio = imageAspectRatio(slide);
  const availableWidth = Math.max(280, viewport.width - 32);
  const availableHeight = Math.max(260, viewport.height - 132);
  const mediaWidth = Math.min(availableWidth, availableHeight * ratio);
  const mediaHeight = mediaWidth / ratio;
  const mediaLeft = (viewport.width - mediaWidth) / 2;
  const mediaTop = (viewport.height - mediaHeight) / 2;

  const finishClose = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
  }, [onClose]);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const overlay = overlayRef.current;
    const media = mediaRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canReturnToOrigin = state.index === state.initialIndex;

    if (!overlay || !media || reduceMotion) {
      finishClose();
      return;
    }

    overlay.dataset.open = "false";
    media.style.transform = canReturnToOrigin
      ? transformRef.current
      : "translate3d(0, 0.75rem, 0) scale(0.985)";
    window.setTimeout(finishClose, 480);
  }, [finishClose, state.index, state.initialIndex]);

  const previous = useCallback(() => {
    onChange(modulo(state.index - 1, slides.length));
  }, [onChange, slides.length, state.index]);

  const next = useCallback(() => {
    onChange(modulo(state.index + 1, slides.length));
  }, [onChange, slides.length, state.index]);

  useEffect(() => {
    const updateViewport = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const media = mediaRef.current;
    if (!overlay || !media) return;

    document.body.style.overflow = "hidden";

    const target = media.getBoundingClientRect();
    const originCenterX = state.origin.left + state.origin.width / 2;
    const originCenterY = state.origin.top + state.origin.height / 2;
    const targetCenterX = target.left + target.width / 2;
    const targetCenterY = target.top + target.height / 2;
    const scaleX = Math.max(0.01, state.origin.width / target.width);
    const scaleY = Math.max(0.01, state.origin.height / target.height);
    const originTransform = `translate3d(${originCenterX - targetCenterX}px, ${originCenterY - targetCenterY}px, 0) scale(${scaleX}, ${scaleY})`;
    transformRef.current = originTransform;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    media.style.transform = reduceMotion ? "none" : originTransform;
    media.getBoundingClientRect();

    const frame = window.requestAnimationFrame(() => {
      overlay.dataset.open = "true";
      media.style.transform = "none";
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [state.origin]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "Tab") {
        const controls = overlayRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!controls?.length) return;

        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, next, previous]);

  return createPortal(
    <div
      ref={overlayRef}
      className="gallery-viewer"
      data-open="false"
      role="dialog"
      aria-modal="true"
      aria-label={`${slide.label}, photo ${state.index + 1} of ${slides.length}`}
    >
      <div className="gallery-viewer__topbar">
        <span className="eyebrow text-paper/65">Science NHS photo archive</span>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tabular-nums text-paper/70">
            {String(state.index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            className="gallery-viewer__control custom-tooltip"
            aria-label="Close photo viewer"
            data-tooltip="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={mediaRef}
        className="gallery-viewer__media"
        style={{
          left: mediaLeft,
          top: mediaTop,
          width: mediaWidth,
          height: mediaHeight,
        }}
      >
        <div key={slide.image} className="gallery-viewer__image-swap relative h-full w-full">
          <ImageWithSkeleton
            src={slide.image}
            alt={getGalleryImageAlt(slide)}
            fill
            quality={85}
            sizes={`${Math.min(100, Math.ceil((mediaWidth / viewport.width) * 100))}vw`}
            className="object-contain"
          />
        </div>
      </div>

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={previous}
            className="gallery-viewer__arrow gallery-viewer__arrow--left custom-tooltip"
            aria-label="Show previous photo"
            data-tooltip="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            className="gallery-viewer__arrow gallery-viewer__arrow--right custom-tooltip"
            aria-label="Show next photo"
            data-tooltip="Next photo"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      ) : null}

      <div className="gallery-viewer__caption">
        <p className="font-serif text-lg text-paper sm:text-xl">{slide.label}</p>
        <p className="mt-1 max-w-2xl text-xs leading-5 text-paper/65 sm:text-sm">
          {slide.caption || slide.sublabel}
        </p>
      </div>
    </div>,
    document.body
  );
}

export function Infinite3DGallery({
  slides,
  ariaLabel = "Photo gallery",
}: Infinite3DGalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const dragRef = useRef<DragState | null>(null);
  const didDragRef = useRef(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState(0);
  const [stageWidth, setStageWidth] = useState(1100);
  const [dragSpeed, setDragSpeed] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [viewer, setViewer] = useState<ViewerState | null>(null);

  const slideCount = slides.length;
  const activeIndex = slideCount ? modulo(Math.round(position), slideCount) : 0;
  const spacing = Math.min(360, Math.max(190, stageWidth * 0.31));
  const baseWidth = Math.min(430, Math.max(230, stageWidth * 0.36));

  const settle = useCallback(() => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      currentRef.current = targetRef.current;
      setPosition(targetRef.current);
      return;
    }

    const animate = () => {
      const difference = targetRef.current - currentRef.current;
      if (Math.abs(difference) < 0.001) {
        currentRef.current = targetRef.current;
        setPosition(targetRef.current);
        setDragSpeed(0);
        frameRef.current = null;
        return;
      }

      currentRef.current += difference * 0.13;
      setPosition(currentRef.current);
      setDragSpeed(Math.min(1, Math.abs(difference) * 0.18));
      frameRef.current = window.requestAnimationFrame(animate);
    };

    frameRef.current = window.requestAnimationFrame(animate);
  }, []);

  const moveBy = useCallback((amount: number) => {
    targetRef.current = Math.round(targetRef.current) + amount;
    settle();
  }, [settle]);

  const goTo = useCallback((index: number) => {
    const currentIndex = modulo(Math.round(currentRef.current), slideCount);
    let delta = index - currentIndex;
    if (delta > slideCount / 2) delta -= slideCount;
    if (delta < -slideCount / 2) delta += slideCount;
    targetRef.current = Math.round(currentRef.current) + delta;
    settle();
  }, [settle, slideCount]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new ResizeObserver(([entry]) => setStageWidth(entry.contentRect.width));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
  }, []);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (slideCount <= 1 || event.button !== 0) return;
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    didDragRef.current = false;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: currentRef.current,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
    setDragging(true);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const now = performance.now();
    const elapsed = Math.max(8, now - drag.lastTime);
    const movement = event.clientX - drag.lastX;
    drag.velocity = -(movement / spacing) * (16 / elapsed);
    drag.lastX = event.clientX;
    drag.lastTime = now;

    const nextPosition = drag.startPosition - (event.clientX - drag.startX) / spacing;
    if (Math.abs(event.clientX - drag.startX) > 5 && !didDragRef.current) {
      didDragRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    currentRef.current = nextPosition;
    targetRef.current = nextPosition;
    setPosition(nextPosition);
    setDragSpeed(Math.min(1, Math.abs(drag.velocity) * 0.75));
  }

  function endPointerDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const projected = currentRef.current + drag.velocity * 1.8;
    targetRef.current = Math.round(projected);
    dragRef.current = null;
    setDragging(false);
    settle();
  }

  function onWheel(event: ReactWheelEvent<HTMLDivElement>) {
    if (slideCount <= 1) return;
    const horizontalIntent = Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
    const delta = horizontalIntent
      ? (event.shiftKey && Math.abs(event.deltaX) < 1 ? event.deltaY : event.deltaX)
      : event.deltaY;
    if (horizontalIntent) event.preventDefault();
    targetRef.current += delta / (horizontalIntent ? 420 : 900);
    settle();
  }

  function openViewer(index: number, trigger: HTMLElement) {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }

    triggerRef.current = trigger;
    setViewer({ index, initialIndex: index, origin: rectFrom(trigger) });
  }

  function closeViewer() {
    setViewer(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  const renderedSlides = useMemo(() => slides.map((slide, index) => {
    const distance = wrappedDistance(index, position, slideCount);
    const absoluteDistance = Math.abs(distance);
    const width = baseWidth * WIDTH_FACTORS[index % WIDTH_FACTORS.length];
    const height = width / imageAspectRatio(slide);
    const x = distance * spacing;
    const y = Y_OFFSETS[index % Y_OFFSETS.length] + absoluteDistance * 5;
    const z = -absoluteDistance * 130;
    const rotateY = Math.max(-28, Math.min(28, -distance * 11));
    const focusScale = 1 - Math.min(0.18, absoluteDistance * 0.055);
    const velocityStretch = 1 + dragSpeed * Math.max(0, 1 - absoluteDistance * 0.2) * 0.055;
    const opacity = absoluteDistance > 3.25 ? 0 : Math.max(0.24, 1 - absoluteDistance * 0.2);
    const isActive = index === activeIndex;

    return (
      <button
        key={slide.image}
        type="button"
        onClick={(event) => openViewer(index, event.currentTarget)}
        className="infinite-gallery__card"
        style={{
          width,
          height,
          zIndex: Math.max(1, 50 - Math.round(absoluteDistance * 10)),
          opacity,
          pointerEvents: absoluteDistance > 2.75 ? "none" : "auto",
          transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${rotateY}deg) scale(${focusScale * velocityStretch}, ${focusScale})`,
        }}
        tabIndex={isActive ? 0 : -1}
        aria-label={`Open ${slide.label}, photo ${index + 1} of ${slideCount}`}
        aria-current={isActive ? "true" : undefined}
      >
        <ImageWithSkeleton
          src={slide.image}
          alt={getGalleryImageAlt(slide)}
          fill
          quality={85}
          draggable={false}
          sizes="(max-width: 640px) 74vw, (max-width: 1024px) 44vw, 28rem"
          className="object-contain"
        />
        <span className="infinite-gallery__card-shade" aria-hidden="true" />
        <span className="infinite-gallery__card-copy">
          <span className="font-serif text-base leading-tight text-white sm:text-lg">{slide.label}</span>
          <span className="mt-1 block font-mono text-[0.61rem] uppercase tracking-[0.12em] text-white/68">
            {slide.sublabel || `Photo ${String(index + 1).padStart(2, "0")}`}
          </span>
        </span>
      </button>
    );
  }), [activeIndex, baseWidth, dragSpeed, position, slideCount, slides, spacing]);

  if (slideCount === 0) {
    return <p className="text-sm text-muted-foreground">No gallery photos have been added yet.</p>;
  }

  const activeSlide = slides[activeIndex];

  return (
    <>
      <div className="infinite-gallery" data-dragging={dragging ? "true" : "false"}>
        <div
          ref={stageRef}
          className="infinite-gallery__stage grain"
          role="region"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPointerDrag}
          onPointerCancel={endPointerDrag}
          onWheel={onWheel}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              moveBy(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              moveBy(1);
            }
          }}
        >
          <div className="infinite-gallery__orbit" aria-hidden="true" />
          {renderedSlides}
          <p className="infinite-gallery__instruction" aria-hidden="true">Drag to explore · Click to expand</p>
        </div>

        <div className="infinite-gallery__footer">
          <div className="min-w-0">
            <p className="truncate font-serif text-lg text-ink">{activeSlide.label}</p>
            <p className="mt-1 line-clamp-2 max-w-xl text-xs leading-5 text-muted-foreground">
              {activeSlide.caption || activeSlide.sublabel}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-[0.68rem] tabular-nums text-muted-foreground" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
            </span>
            {slideCount > 1 ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => moveBy(-1)}
                  className="infinite-gallery__nav custom-tooltip"
                  aria-label="Show previous photo"
                  data-tooltip="Previous photo"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => moveBy(1)}
                  className="infinite-gallery__nav custom-tooltip"
                  aria-label="Show next photo"
                  data-tooltip="Next photo"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {viewer ? (
        <ExpandedGalleryViewer
          slides={slides}
          state={viewer}
          onChange={(index) => {
            goTo(index);
            setViewer((current) => current ? { ...current, index } : current);
          }}
          onClose={closeViewer}
        />
      ) : null}
    </>
  );
}
