"use client";

import { useEffect, useRef, useState } from "react";

const TRACK_PADDING = 8;
const MIN_THUMB_HEIGHT = 32;
const HIDE_DELAY_MS = 1000;

export default function ScrollIndicator() {
  const [visible, setVisible] = useState(false);
  const [thumb, setThumb] = useState({ top: TRACK_PADDING, height: 0 });
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateThumb = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const maxScroll = scrollHeight - clientHeight;

      if (maxScroll <= 0) {
        setThumb({ top: TRACK_PADDING, height: 0 });
        return false;
      }

      const trackHeight = clientHeight - TRACK_PADDING * 2;
      const thumbHeight = Math.max(
        MIN_THUMB_HEIGHT,
        (clientHeight / scrollHeight) * trackHeight
      );
      const scrollRatio = window.scrollY / maxScroll;
      const thumbTop =
        TRACK_PADDING + scrollRatio * (trackHeight - thumbHeight);

      setThumb({ top: thumbTop, height: thumbHeight });
      return true;
    };

    const handleScroll = () => {
      const isScrollable = updateThumb();
      if (!isScrollable) return;

      setVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, HIDE_DELAY_MS);
    };

    updateThumb();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateThumb, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateThumb);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  if (thumb.height <= 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-[6px] top-0 z-50 w-[4px] rounded-full bg-black/30 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        height: `${thumb.height}px`,
        transform: `translateY(${thumb.top}px)`,
      }}
    />
  );
}
