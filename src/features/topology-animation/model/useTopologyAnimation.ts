"use client";

import { createTimeline } from "animejs";
import { useEffect, useRef, useState, type PointerEvent } from "react";

export function useTopologyAnimation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const systemLensRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  useEffect(() => {
    const timeline = createTimeline({
      defaults: { ease: "inOutSine" },
      autoplay: false,
      loop: true,
    });

    timeline
      .add(".system-orbit-wide > i", { rotate: "1turn", duration: 12000 }, 0)
      .add(".system-orbit-tall > i", { rotate: "-1turn", duration: 16000 }, 0)
      .add(".system-orbit-detail > i", { rotate: "1turn", duration: 20000 }, 0)
      .add(".system-packet-rotator", { rotate: "1turn", duration: 5200, ease: "linear" }, 0)
      .add(".system-core-glow", { scale: [0.92, 1.08], duration: 1800 }, 0)
      .add(".system-live-dot", { opacity: [0.42, 1], duration: 780 }, 0);

    timelineRef.current = timeline;

    return () => {
      timeline.cancel();
      timelineRef.current = null;
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    event.currentTarget.style.setProperty("--shift-x", `${(x * 3).toFixed(2)}px`);
    event.currentTarget.style.setProperty("--shift-y", `${(y * 3).toFixed(2)}px`);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--shift-x", "0px");
    event.currentTarget.style.setProperty("--shift-y", "0px");
  };

  const handleHoverStart = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timelineRef.current?.play();
    setIsPlaying(true);
  };

  const handleHoverEnd = () => {
    timelineRef.current?.pause();
    setIsPlaying(false);
  };

  return {
    handleHoverEnd,
    handleHoverStart,
    handlePointerLeave,
    handlePointerMove,
    isPlaying,
    systemLensRef,
  };
}
