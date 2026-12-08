"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const themes = [
  { id: "blue", name: "Sky", colour: "#789bd0" },
  { id: "mint", name: "Mint", colour: "#76a88b" },
  { id: "cream", name: "Cream", colour: "#c4a65c" },
  { id: "peach", name: "Peach", colour: "#c58e77" },
  { id: "dark", name: "Night", colour: "#252d3b" },
] as const;

type ThemeId = (typeof themes)[number]["id"];

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>("cream");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = window.localStorage.getItem("era-theme");
    const initialTheme = themes.some((item) => item.id === savedTheme)
      ? (savedTheme as ThemeId)
      : "cream";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function switchTheme() {
    const currentIndex = themes.findIndex((item) => item.id === theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme.id);
    document.documentElement.dataset.theme = nextTheme.id;
    window.localStorage.setItem("era-theme", nextTheme.id);
  }

  if (!mounted) return null;

  const currentTheme = themes.find((item) => item.id === theme) ?? themes[0];
  const nextTheme = themes[(themes.findIndex((item) => item.id === theme) + 1) % themes.length];

  return createPortal(
    <button
      className="theme-toggle theme-cycle-button"
      type="button"
      onClick={switchTheme}
      aria-label={`Switch website colour to ${nextTheme.name}`}
      title={`Switch to ${nextTheme.name}`}
    >
      <span className="theme-cycle-swatch" style={{ background: currentTheme.colour }} aria-hidden="true" />
      <span className="theme-cycle-name">{currentTheme.name}</span>
    </button>,
    document.body
  );
}
