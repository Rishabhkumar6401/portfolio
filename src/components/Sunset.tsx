"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  Download,
  Pause,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Mail,
} from "lucide-react";
import { siGithub } from "simple-icons";
import { links } from "@/content/profile";
import Soundtrack from "./Soundtrack";

const sections = ["Projects", "Experience", "About me", "Contact"];
const slugs = ["work", "experience", "about", "contact", "terminal"];

function Heart() {
  return (
    <svg aria-hidden="true" viewBox="0 0 13 12" shapeRendering="crispEdges">
      <path
        fill="#ff507a"
        d="M1 2H2V1H5V2H6V3H7V2H8V1H11V2H12V6H11V7H10V8H9V9H8V10H7V11H6V10H5V9H4V8H3V7H2V6H1Z"
      />
      <path fill="#ffccb3" d="M2 3H3V2H5V3H3V5H2Z" />
      <path
        fill="#be295e"
        d="M11 3H12V6H11V7H10V8H9V9H8V10H7V11H6V10H5V9H7V8H8V7H9V6H10V5H11Z"
      />
    </svg>
  );
}

function Terminal() {
  const [output, setOutput] = useState("Connecting…");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/rishabh", {
          signal: controller.signal,
        });
        if (!response.ok) throw Error();
        const data = await response.json();
        setOutput(response.status + " OK\n" + JSON.stringify(data, null, 2));
      } catch {
        if (!controller.signal.aborted) setOutput("Request failed. Try again.");
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);
  return (
    <div>
      <small>GET /api/rishabh</small>
      <pre aria-live="polite">{output}</pre>
      <button
        onClick={() => {
          setOutput("Connecting…");
          setAttempt(attempt + 1);
        }}
      >
        Run again ↵
      </button>
    </div>
  );
}

function Scenery({ open }: { open: () => void }) {
  const [pets, setPets] = useState(0);
  return (
    <div className="vista">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet="/hilltop-mobile.webp" />
        {/* Fixed-resolution pixel art, with a different composition on phones. */}

        <img alt="" src="/hilltop.webp" fetchPriority="high" />
      </picture>
      <div className="embers" aria-hidden="true">
        {Array.from({ length: 34 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 100) + "%",
              animationDelay: -i * 1.7 + "s",
              animationDuration: 4 + (i % 6) + "s",
            }}
          />
        ))}
      </div>
      <div className="sky" aria-hidden="true">
        {Array.from({ length: 19 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 17) % 88) + "%",
              top: 3 + ((i * i * 7 + 5 * i) % 27) + "%",
              animationDelay: -i * 0.7 + "s",
            }}
          />
        ))}
        <b />
      </div>
      <button
        className="computer"
        aria-label="Run GET /api/rishabh"
        onClick={open}
      >
        <span>&gt;_</span>
      </button>
      <button
        className="ginger"
        aria-label="Pet the cat"
        onClick={() => setPets((n) => n + 1)}
      >
        {pets > 0 && (
          <span key={pets}>
            <Heart />
          </span>
        )}
      </button>
    </div>
  );
}

export default function Sunset({ children }: { children: ReactNode[] }) {
  const [paused, setPaused] = useState(false);
  const [choice, setChoice] = useState(0);
  const [page, setPage] = useState(-1);
  const modal = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLElement>(null);
  const scroll = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function route() {
      const i = slugs.indexOf(location.hash.slice(1));
      setPage(i);
      if (i >= 0 && i < sections.length) setChoice(i);
    }
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  useEffect(() => {
    const box = modal.current;
    if (page < 0) {
      if (box?.open) {
        const last = Number(box.dataset.page);
        box.close();
        if (last < sections.length)
          menu.current?.querySelectorAll("a")[last]?.focus();
      }
      return;
    }
    if (box) box.dataset.page = String(page);
    if (!box?.open) box?.showModal();
    if (scroll.current) scroll.current.scrollTop = 0;
  }, [page]);
  function navigate(index: number) {
    const next = (index + sections.length) % sections.length;
    history.replaceState(null, "", "#" + slugs[next]);
    setPage(next);
    setChoice(next);
  }
  function close() {
    history.replaceState(null, "", location.pathname + location.search);
    setPage(-1);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (page !== -1) {
        if (page !== 4 && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          navigate(page + (e.key === "ArrowRight" ? 1 : -1));
        }
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const next =
          (choice + (e.key === "ArrowDown" ? 1 : -1) + sections.length) %
          sections.length;
        menu.current?.querySelectorAll("a")[next]?.focus();
      }
      if (e.key === "Enter" && document.activeElement === document.body) {
        location.hash = slugs[choice];
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [choice, page]);
  return (
    <main className={"sunset" + (paused ? " still" : "")}>
      <Scenery
        open={() => {
          location.hash = "terminal";
        }}
      />
      <header className="hud">
        <div className="lives" aria-hidden="true">
          <Heart />
          <Heart />
          <Heart />
        </div>
        <div className="game-controls">
          <button
            className="motion-control"
            aria-label={paused ? "Resume motion" : "Pause motion"}
            title={paused ? "Resume motion" : "Pause motion"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <Soundtrack />
          <a href={links.resume} download="Rishabh_Kumar_Backend_Engineer.pdf">
            <Download size={18} /> Resume
          </a>
        </div>
      </header>
      <div className="title-screen">
        <h1>
          Rishabh
          <br />
          Kumar
        </h1>
        <p>Backend Engineer</p>
        <nav aria-label="Portfolio" ref={menu}>
          {sections.map((name, i) => (
            <a
              key={name}
              href={"#" + slugs[i]}
              className={choice === i ? "chosen" : ""}
              onPointerEnter={() => setChoice(i)}
              onFocus={() => setChoice(i)}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
      <footer>
        <div className="keys" aria-hidden="true">
          <kbd>↑</kbd>
          <kbd>↓</kbd> Navigate <kbd>Enter</kbd> Select
        </div>
        <div className="outbound">
          <a href={links.github} aria-label="GitHub">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
              <path d={siGithub.path} />
            </svg>
          </a>
          <a href={links.linkedin} aria-label="LinkedIn">
            <b>in</b>
          </a>
          <a href={"mailto:" + links.email} aria-label="Email">
            <Mail size={25} />
          </a>
        </div>
      </footer>
      <dialog
        ref={modal}
        aria-labelledby="chapter-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === modal.current) close();
        }}
      >
        <div className="book">
          <header>
            <h2 id="chapter-title">{sections[page] ?? "Profile API"}</h2>
            <button aria-label="Close" onClick={close}>
              <X />
            </button>
          </header>
          <div className="reading" ref={scroll} tabIndex={0}>
            {children.map((child, i) => (
              <div key={i} hidden={i !== page}>
                {child}
              </div>
            ))}
            {page === 4 && <Terminal />}
          </div>
          <div className="turn">
            {page === 4 ? (
              <a href="/api/rishabh" target="_blank" rel="noopener">
                View JSON ↗
              </a>
            ) : (
              <>
                <button onClick={() => navigate(page - 1)}>
                  <ChevronLeft size={18} />
                  {sections[(page + 3) % 4]}
                </button>
                <button onClick={() => navigate(page + 1)}>
                  {sections[(page + 1) % 4]}
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </main>
  );
}
