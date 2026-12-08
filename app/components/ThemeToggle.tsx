"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Moon, Palette, Sun } from "lucide-react";

const themes = [
  { id: "blue", name: "Sky", note: "Calm blue", swatches: ["#e6efff", "#c9dcfb", "#345b91"] },
  { id: "mint", name: "Mint", note: "Fresh green", swatches: ["#e5f3eb", "#c8e4d4", "#3c725b"] },
  { id: "cream", name: "Cream", note: "Warm neutral", swatches: ["#fbf2d7", "#f1dfad", "#806b39"] },
  { id: "peach", name: "Peach", note: "Soft warmth", swatches: ["#f9e9e1", "#f0d0c2", "#9b6653"] },
  { id: "dark", name: "Night", note: "Low-light", swatches: ["#171b22", "#2a303a", "#91a9c8"] },
] as const;

type ThemeId = (typeof themes)[number]["id"];

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>("blue");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("era-theme");
    const valid = themes.some((item) => item.id === saved);
    const initial = valid ? (saved as ThemeId) : "blue";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  function chooseTheme(next: ThemeId) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("era-theme", next);
    setOpen(false);
  }

  const active = themes.find((item) => item.id === theme) ?? themes[0];

  return (
    <div className="theme-picker">
      <button
        className="theme-toggle"
        type="button"
        aria-label="Choose website colour theme"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        <Palette size={15} />
        <span>Theme</span>
        <span className="theme-current-swatch" style={{ background: active.swatches[0], borderColor: active.swatches[2] }} />
        <ChevronDown size={13} className={open ? "theme-chevron is-open" : "theme-chevron"} />
      </button>
      {open && (
        <div className="theme-menu" role="dialog" aria-label="Website colour themes">
          <div className="theme-menu-heading">
            <div><strong>Choose a colour</strong><small>Set the mood across the site.</small></div>
            <span>ERA THEMES</span>
          </div>
          <div className="theme-options">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={theme === item.id ? "theme-option is-active" : "theme-option"}
                onClick={() => chooseTheme(item.id)}
                aria-pressed={theme === item.id}
              >
                <span className="theme-swatches">
                  {item.swatches.map((colour) => <i key={colour} style={{ background: colour }} />)}
                </span>
                <span className="theme-option-copy"><strong>{item.name}</strong><small>{item.note}</small></span>
                {theme === item.id && <Check size={15} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
