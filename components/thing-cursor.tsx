"use client";

import { useEffect, useRef } from "react";

type Pose = "default" | "point" | "press" | "grab";

const SIZE = 36;

// Hotspots (px within the 36px box) sit on the fingertip that does the "clicking" in each pose.
const POSES: Record<Pose, { src: string; height: number; hotspot: [number, number] }> = {
  default: { src: "/images/hand-cursor@2x.png", height: 30, hotspot: [1, 24] },
  point: { src: "/images/cursor-point.png", height: SIZE, hotspot: [9, 0] },
  press: { src: "/images/cursor-press.png", height: SIZE, hotspot: [4, 35] },
  grab: { src: "/images/cursor-grab.png", height: SIZE, hotspot: [18, 18] },
};

const DRAG_SELECTOR = '[draggable="true"], [data-cursor="grab"]';
const BUTTON_SELECTOR =
  'button, [role="button"], input[type="submit"], input[type="button"], input[type="reset"], [data-cursor="press"]';
const LINK_SELECTOR =
  'a[href], [role="link"], summary, select, label[for], [data-cursor="point"]';
const NATIVE_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"], [data-cursor="native"]';

function resolvePose(target: EventTarget | null, isDown: boolean): Pose | "native" {
  if (!(target instanceof Element)) return "default";
  if (target.closest(NATIVE_SELECTOR)) return "native";
  if (target.closest(DRAG_SELECTOR)) return "grab";
  if (target.closest(BUTTON_SELECTOR)) return "press";
  if (target.closest(LINK_SELECTOR)) return "point";
  return isDown ? "grab" : "default";
}

export function ThingCursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Activates only once a real mouse moves, so touch-only devices never lose the native cursor
    // and hybrid laptops switch back to it as soon as the screen is touched.
    const html = document.documentElement;

    let isDown = false;
    let isDraggingSelection = false;
    let lastTarget: EventTarget | null = null;
    let frame = 0;
    let x = -100;
    let y = -100;

    const applyPose = () => {
      const pose = resolvePose(lastTarget, isDown && !isDraggingSelection);
      if (pose === "native") {
        root.dataset.hidden = "true";
        html.classList.remove("thing-cursor-active");
        return;
      }
      html.classList.add("thing-cursor-active");
      root.dataset.hidden = "false";
      root.dataset.pose = pose;
    };

    const render = () => {
      frame = 0;
      root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (event.target !== lastTarget) {
        lastTarget = event.target;
        applyPose();
      }
      if (root.dataset.visible !== "true") root.dataset.visible = "true";
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        root.dataset.visible = "false";
        html.classList.remove("thing-cursor-active");
        lastTarget = null;
        return;
      }
      if (event.button !== 0) return;
      isDown = true;
      // Plain text keeps its native selection behaviour; the hand only "grabs" non-text surfaces.
      const target = event.target as Element | null;
      isDraggingSelection = !!target?.closest("p, h1, h2, h3, li, span");
      root.dataset.pressing = "true";
      applyPose();
    };

    const onUp = () => {
      isDown = false;
      isDraggingSelection = false;
      root.dataset.pressing = "false";
      applyPose();
    };

    const onLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) root.dataset.visible = "false";
    };

    const onDragStart = () => {
      root.dataset.pose = "grab";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onUp);
    document.addEventListener("mouseout", onLeave);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      cancelAnimationFrame(frame);
      html.classList.remove("thing-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onUp);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="thing-cursor"
      data-pose="default"
      data-visible="false"
      data-hidden="false"
      data-pressing="false"
    >
      {(Object.keys(POSES) as Pose[]).map((pose) => {
        const { src, height, hotspot } = POSES[pose];
        return (
          <img
            key={pose}
            src={src}
            alt=""
            width={SIZE}
            height={height}
            draggable={false}
            data-pose-img={pose}
            className="thing-cursor__pose"
            style={{
              left: -hotspot[0],
              top: -hotspot[1],
              transformOrigin: `${hotspot[0]}px ${hotspot[1]}px`,
            }}
          />
        );
      })}
    </div>
  );
}
