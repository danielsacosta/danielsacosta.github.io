"use client";

import { createTimeline } from "animejs";
import { useEffect, useRef, useState } from "react";

export function useArchitectureHover() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const timelineRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  useEffect(() => {
    timelineRef.current?.cancel();
    timelineRef.current = null;

    if (
      hoveredIndex === null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const hoveredNode = document.querySelector<HTMLElement>(
      `.architecture-node.node-${hoveredIndex + 1}`,
    );
    const nodeRing = hoveredNode?.querySelector<HTMLElement>(".node-ring");
    const packets = Array.from(
      document.querySelectorAll<HTMLElement>(".map-line.is-active .map-packet"),
    );

    if (!hoveredNode || !nodeRing || packets.length === 0) {
      return;
    }

    const timeline = createTimeline({
      defaults: { ease: "out(3)" },
      autoplay: true,
      loop: true,
    });

    timeline
      .add(hoveredNode, { scale: [1, 1.025, 1], duration: 1100 }, 0)
      .add(nodeRing, { scale: [1, 1.06, 1], duration: 1100 }, 0)
      .add(packets, { left: ["0%", "100%"], opacity: [0, 1, 0], duration: 1100, ease: "linear" }, 0);

    timelineRef.current = timeline;

    return () => {
      timeline.cancel();
      if (timelineRef.current === timeline) {
        timelineRef.current = null;
      }
    };
  }, [hoveredIndex]);

  return {
    hoveredIndex,
    setHoveredIndex,
  };
}
