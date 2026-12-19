"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ChevronLeft,
  Folder,
  Maximize2,
  Minus,
  Moon,
  Sun,
  Terminal,
  X,
} from "lucide-react";

export default function ToolWindow({ children }: { children: ReactNode }) {
  const slug = useSelectedLayoutSegment();
  const [mode, setMode] = useState<"normal" | "min" | "max">("normal");
  const [light, setLight] = useState(false);
  const expand = () => setMode(mode === "max" ? "normal" : "max");
  return (
    <div
      className={
        "tool-desktop " +
        (slug ? "utility" : "launcher") +
        " " +
        mode +
        (light ? " daylight" : "")
      }
    >
      <main className="tool-window" hidden={mode === "min"}>
        <header className="tool-title">
          <div className="tool-lights">
            <Link
              href="/"
              title="Return to portfolio"
              aria-label="Close and return to portfolio"
            >
              <X />
            </Link>
            <button
              title="Minimize"
              aria-label="Minimize"
              onClick={() => setMode("min")}
            >
              <Minus />
            </button>
            <button
              title={mode === "max" ? "Restore size" : "Maximize"}
              aria-label={mode === "max" ? "Restore size" : "Maximize"}
              onClick={expand}
            >
              <Maximize2 />
            </button>
          </div>
          <span onDoubleClick={expand}>
            <Folder size={15} fill="currentColor" />
            <span className="owner-name">rishabh — </span>~/tools
            {slug ? "/" + slug : ""}
          </span>
          <button
            className="appearance"
            aria-label={light ? "Use dark theme" : "Use light theme"}
            title="Switch theme"
            onClick={() => setLight(!light)}
          >
            {light ? <Moon size={16} /> : <Sun size={17} />}
          </button>
        </header>
        <div className="tool-content" key={slug ?? "home"}>
          {slug && (
            <Link className="tools-return" href="/tools">
              <ChevronLeft size={16} />
              All tools
            </Link>
          )}
          {children}
        </div>
        <footer className="tool-bottom">
          <Link href="/">
            <Terminal size={16} />
            Back to portfolio
          </Link>
          {slug ? (
            <Link href="/tools">
              All tools <span>↗</span>
            </Link>
          ) : (
            <span className="shortcuts">
              <kbd>↑</kbd>
              <kbd>↓</kbd> Navigate <kbd>↵</kbd> Open
            </span>
          )}
        </footer>
      </main>
      {mode === "min" && (
        <button className="restore-tools" onClick={() => setMode("normal")}>
          <Terminal size={18} /> Restore tools
        </button>
      )}
    </div>
  );
}
