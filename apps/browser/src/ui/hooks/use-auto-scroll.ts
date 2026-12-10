import { useCallback, useEffect, useRef, useState } from 'react';

type UseAutoScrollOptions = {
  enabled?: boolean;
  initializeAtBottom?: boolean;
  mode?: 'dom' | 'virtuoso';
  scrollEndThreshold?: number;
};

/**
 * Scrolls a list to the bottom while the user is "following" it.
 *
 * Following is only ever disabled by *user intent*: wheel-up, a drag inside
 * the scroller, or keyboard navigation. Programmatic scrolls and layout
 * re-measurements (both common while tokens stream in) move `scrollTop`
 * around constantly, and treating those as user intent silently unpins a
 * list the user never left.
 */
export function useAutoScroll({
  enabled = true,
  initializeAtBottom = true,
  mode = 'dom',
  scrollEndThreshold = 80,
}: UseAutoScrollOptions = {}) {
  const viewportRef = useRef<HTMLElement | null>(null);
  const shouldFollowRef = useRef(true);
  const scrollFrameRef = useRef<number | null>(null);
  /** True while the user is actively dragging inside the scroller. */
  const pointerDownRef = useRef(false);
  const [scroller, setScroller] = useState<HTMLElement | null>(null);
  const [followOutput, setFollowOutput] = useState<'auto' | false>('auto');
  const [isAtBottom, setIsAtBottom] = useState(true);

  const setShouldFollow = useCallback((shouldFollow: boolean) => {
    if (shouldFollowRef.current === shouldFollow) return;
    shouldFollowRef.current = shouldFollow;
    setFollowOutput(shouldFollow ? 'auto' : false);
  }, []);

  const scrollToBottom = useCallback(() => {
    if (scrollFrameRef.current !== null)
      cancelAnimationFrame(scrollFrameRef.current);

    scrollFrameRef.current = requestAnimationFrame(() => {
      scrollFrameRef.current = null;
      const viewport = viewportRef.current;
      if (!viewport || !shouldFollowRef.current) return;
      viewport.scrollTop = viewport.scrollHeight;
    });
  }, []);

  const scrollerRef = useCallback(
    (element: HTMLElement | Window | null) => {
      const viewport = element instanceof HTMLElement ? element : null;
      viewportRef.current = viewport;
      if (viewport) setShouldFollow(true);
      else shouldFollowRef.current = false;
      setScroller(viewport);
    },
    [setShouldFollow],
  );

  const forceEnableAutoScroll = useCallback(() => {
    setShouldFollow(true);
    scrollToBottom();
  }, [scrollToBottom, setShouldFollow]);

  const disableAutoScroll = useCallback(() => {
    setShouldFollow(false);
  }, [setShouldFollow]);

  const isAutoScrollEnabled = useCallback(() => shouldFollowRef.current, []);

  const atBottomStateChange = useCallback(
    (atBottom: boolean) => {
      setIsAtBottom(atBottom);
      if (atBottom) setShouldFollow(true);
      // Virtuoso re-measures streamed content continuously. Losing the bottom
      // while we are still following is a measurement artefact, not user
      // intent — re-pin instead of stopping the follow.
      else if (shouldFollowRef.current) scrollToBottom();
    },
    [scrollToBottom, setShouldFollow],
  );

  useEffect(() => {
    if (!scroller || !enabled) return;

    const getDistanceFromBottom = () =>
      scroller.scrollHeight - (scroller.scrollTop + scroller.clientHeight);

    const handleScroll = () => {
      // A drag that pulls the viewport away from the bottom is an explicit
      // opt-out. Everything else (our own scrolls, Virtuoso re-measuring, the
      // spacer shrinking) is layout noise and must keep following.
      if (!pointerDownRef.current) return;
      if (getDistanceFromBottom() > scrollEndThreshold) setShouldFollow(false);
    };
    const handleScrollEnd = () => {
      if (getDistanceFromBottom() <= scrollEndThreshold) setShouldFollow(true);
    };
    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY < 0 && scroller.scrollHeight > scroller.clientHeight)
        setShouldFollow(false);
    };
    const handlePointerDown = (event: PointerEvent | MouseEvent) => {
      // Only primary-button drags inside the scroller count as user intent.
      if (event.button !== 0) return;
      pointerDownRef.current = true;
    };
    const handlePointerUp = () => {
      pointerDownRef.current = false;
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey) return;
      if (
        event.key === 'ArrowUp' ||
        event.key === 'PageUp' ||
        event.key === 'Home'
      ) {
        if (getDistanceFromBottom() > 0) setShouldFollow(false);
      }
    };

    scroller.addEventListener('wheel', handleWheel, { passive: true });
    scroller.addEventListener('scroll', handleScroll, { passive: true });
    scroller.addEventListener('scrollend', handleScrollEnd);
    scroller.addEventListener('pointerdown', handlePointerDown);
    scroller.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    let observer: MutationObserver | undefined;
    if (mode === 'dom') {
      observer = new MutationObserver(scrollToBottom);
      observer.observe(scroller, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    if (initializeAtBottom) forceEnableAutoScroll();

    return () => {
      scroller.removeEventListener('wheel', handleWheel);
      scroller.removeEventListener('scroll', handleScroll);
      scroller.removeEventListener('scrollend', handleScrollEnd);
      scroller.removeEventListener('pointerdown', handlePointerDown);
      scroller.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      observer?.disconnect();
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
        scrollFrameRef.current = null;
      }
    };
  }, [
    enabled,
    forceEnableAutoScroll,
    initializeAtBottom,
    mode,
    scrollEndThreshold,
    scroller,
    scrollToBottom,
    setShouldFollow,
  ]);

  return {
    scroller,
    scrollerRef,
    forceEnableAutoScroll,
    disableAutoScroll,
    isAutoScrollEnabled,
    followOutput,
    isAtBottom,
    atBottomStateChange,
    scrollToBottom,
  };
}
