"use client";

import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/src/entities/project";

export function useProjectExplorer() {
  const [activeProjectName, setActiveProjectName] = useState("BrewRelay");
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  const activeProject =
    projects.find((project) => project.name === activeProjectName) ?? projects[0];

  return {
    activeFilter,
    activeProject,
    activeProjectName,
    setActiveFilter,
    setActiveProjectName,
    visibleProjects,
  };
}
