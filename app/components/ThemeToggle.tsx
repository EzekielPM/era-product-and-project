"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Palette } from "lucide-react";

const themes = [
  { id: "blue", name: "Sky", colour: "#789bd0", edge: "#dce8fa" },
  { id: "mint", name: "Mint", colour: "#76a88b", edge: "#dcefe2" },
  { id: "cream", name: "Cream", colour: "#c4a65c", edge: "#f5e8bf" },
  { id: "peach", name: "Peach", colour: "#c58e77", edge: "#f4ded3" },
  { id: "dark", name: "Night", colour: "#252d3b", edge: "#8499b8" },
] as const;

type ThemeId = (typeof themes)[number]["id"];
type Dock = "left" | "right";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>("blue");
  const [open, setOpen] = useState(false);
  const [dock, setDock] = useState<Dock>("right");
  const [mounted, setMounted] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const suppressClick = useRef(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = window.localStorage.getItem("era-theme");
    const validTheme = themes.some((item) => item.id === savedTheme);
    const initialTheme = validTheme ? (savedTheme as ThemeId) : "blue";
    const savedDock = window.localStorage.getItem("era-theme-dock");
    const initialDock: Dock = savedDock === "left" ? "left" : "right";
    setTheme(initialTheme);
    setDock(initialDock);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function chooseTheme(next: ThemeId) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("era-theme", next);
  }

  function startDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!(event.target as HTMLElement).closest(".theme-toggle")) return;
    dragStart.current = { x: event.clientX, y: event.clientY };
    dragged.current = false;
    (event.target as HTMLElement).closest(".theme-toggle")?.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return;
    const dx = event.clientX - dragStart.current.x;
    const dy = event.clientY - dragStart.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 8) dragged.current = true;
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (dragged.current) {
      const nextDock: Dock = event.clientX < window.innerWidth / 2 ? "left" : "right";
      setDock(nextDock);
      window.localStorage.setItem("era-theme-dock", nextDock);
      suppressClick.current = true;
      window.setTimeout(() => { suppressClick.current = false; }, 0);
    }
    dragStart.current = null;
  }

  function toggleMenu() {
    if (suppressClick.current) return;
    setOpen((value) => !value);
  }

  if (!mounted) return null;

  return createPortal(
    <div className={`theme-picker theme-picker-${dock}`}
      onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag}
      onPointerCancel={endDrag}>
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
          <small className="theme-drag-hint">Drag the colour button to either bottom corner.</small>
        </div>
      )}
      <button className={open ? "theme-toggle is-open" : "theme-toggle"} type="button"
        aria-label={open ? "Close colour choices" : "Open colour choices"}
        aria-expanded={open} aria-haspopup="dialog" onClick={toggleMenu}>
        <span className="theme-toggle-balls" aria-hidden="true">
          {themes.map((item) => <i key={item.id} style={{ background: item.colour }} />)}
        </span>
        <Palette size={19} />
      </button>
    </div>,
    document.body
  );
}
