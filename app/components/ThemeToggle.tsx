"use client";

import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";

const themes = [
  { id: "blue", name: "Sky", colour: "#789bd0", edge: "#dce8fa" },
  { id: "mint", name: "Mint", colour: "#76a88b", edge: "#dcefe2" },
  { id: "cream", name: "Cream", colour: "#c4a65c", edge: "#f5e8bf" },
  { id: "peach", name: "Peach", colour: "#c58e77", edge: "#f4ded3" },
  { id: "dark", name: "Night", colour: "#252d3b", edge: "#8499b8" },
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
  }

  return (
    <div className="theme-picker">
      {open && (
        <div className="theme-menu" role="dialog" aria-label="Choose a website colour">
          <div className="theme-menu-heading">
            <div><strong>Choose your colour</strong><small>Your choice follows you around ERA.</small></div>
            <span>COLOUR</span>
          </div>
          <div className="theme-options">
            {themes.map((item) => (
              <button key={item.id} type="button"
                className={theme === item.id ? "theme-option is-active" : "theme-option"}
                onClick={() => chooseTheme(item.id)} aria-pressed={theme === item.id}
                aria-label={item.name + " theme"}>
                <span className="theme-ball" style={{ background: item.colour, boxShadow: `inset 0 0 0 3px ${item.edge}` }} />
                <span className="theme-option-copy"><strong>{item.name}</strong></span>
                {theme === item.id && <Check size={15} />}
              </button>
            ))}
          </div>
        </div>
      )}
      <button className={open ? "theme-toggle is-open" : "theme-toggle"} type="button"
        aria-label={open ? "Close colour choices" : "Open colour choices"}
        aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen((value) => !value)}>
        <span className="theme-toggle-balls" aria-hidden="true">
          {themes.map((item) => <i key={item.id} style={{ background: item.colour }} />)}
        </span>
        <Palette size={15} />
      </button>
    </div>
  );
}
