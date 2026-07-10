"use client";

import { useState } from "react";

export function useSiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return {
    menuOpen,
    toggleMenu: () => setMenuOpen((current) => !current),
    closeMenu: () => setMenuOpen(false),
  };
}
