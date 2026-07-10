"use client";

import { useState } from "react";
import { runtimeNodes } from "@/src/entities/runtime-node";

export function useRuntimeNodeSelection() {
  const [activeRuntimeNodeId, setActiveRuntimeNodeId] = useState("runtime");
  const activeRuntimeNode =
    runtimeNodes.find((node) => node.id === activeRuntimeNodeId) ?? runtimeNodes[2];

  return {
    activeRuntimeNode,
    activeRuntimeNodeId,
    setActiveRuntimeNodeId,
  };
}
