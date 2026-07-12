"use client";

import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/src/entities/project";

export function useProjectExplorer() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return {
    activeFilter,
    setActiveFilter,
    visibleProjects,
  };
}
