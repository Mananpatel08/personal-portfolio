import { useLayoutEffect, useRef, type DOMAttributes } from "react";

type Drag = {
  id: number;
  startX: number;
  tab: HTMLAnchorElement;
  moved: boolean;
};

function slide(pill: HTMLElement, from: string, to = "none") {
  pill.getAnimations().forEach((animation) => animation.cancel());
  pill.style.transform = to;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  pill.animate([{ transform: from }, { transform: to }], {
    duration: 320,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  });
}

function tabTransform(from: HTMLElement, to: HTMLElement) {
  return `translateX(${from.offsetLeft - to.offsetLeft}px) scaleX(${from.offsetWidth / to.offsetWidth})`;
}

export function useNavPill(pathname: string, mode: string) {
  const highlight = useRef<HTMLSpanElement>(null);
  const previousTab = useRef<HTMLElement | null>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);

  useLayoutEffect(() => {
    drag.current = null;
    const pill = highlight.current;
    const from = previousTab.current;
    const to = pill?.parentElement ?? null;
    previousTab.current = to;
    if (!pill || !from?.offsetWidth || !to?.offsetWidth || from === to) return;
    slide(pill, tabTransform(from, to));
  }, [pathname, mode]);

  function finish(target?: HTMLAnchorElement) {
    const current = drag.current;
    drag.current = null;
    const pill = highlight.current;
    if (!current?.moved || !pill) return;
    suppressClick.current = true;
    if (!target || target === current.tab) {
      slide(pill, pill.style.transform);
      return;
    }

    // Snap immediately while Next loads the route. Avoid replaying the slide on commit.
    slide(pill, pill.style.transform, tabTransform(target, current.tab));
    previousTab.current = target;
    target.click();
  }

  const gestures: DOMAttributes<HTMLElement> = {
    onPointerDown(event) {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick.current = false;
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const tab = highlight.current?.closest("a");
      if (!tab || !tab.contains(event.target as Node)) return;
      tab.setPointerCapture(event.pointerId);
      drag.current = { id: event.pointerId, startX: event.clientX, tab, moved: false };
    },
    onContextMenu(event) {
      // Keep a long touch on the active pill from opening the link menu mid-drag.
      if (drag.current && window.matchMedia("(pointer: coarse)").matches) {
        event.preventDefault();
      }
    },
    onPointerMove(event) {
      const current = drag.current;
      const pill = highlight.current;
      if (!current || current.id !== event.pointerId || !pill) return;
      const dx = event.clientX - current.startX;
      if (!current.moved) {
        if (Math.abs(dx) < 5) return;
        current.moved = true;
        pill.getAnimations().forEach((animation) => animation.cancel());
      }
      // Pointer coordinates include the scroll zoom. Transforms use unscaled pixels.
      const nav = event.currentTarget;
      const scale = nav.getBoundingClientRect().width / nav.offsetWidth;
      const { offsetLeft, offsetWidth } = current.tab;
      const limit = nav.clientWidth - offsetWidth - offsetLeft;
      const x = Math.max(-offsetLeft, Math.min(dx / scale, limit));
      pill.style.transform = `translateX(${x}px)`;
    },
    onPointerUp(event) {
      if (drag.current?.id !== event.pointerId) return;
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest("a");
      finish(target && event.currentTarget.contains(target) ? target : undefined);
    },
    onLostPointerCapture(event) {
      if (drag.current?.id === event.pointerId) finish();
    },
    onKeyDown(event) {
      if (event.key === "Escape") finish();
    },
    onClickCapture(event) {
      // Ignore the browser's click on the captured link after a drag, but allow
      // keyboard activation and the destination link's programmatic click.
      if (suppressClick.current && event.detail > 0) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }
    },
  };

  return { highlight, gestures };
}
