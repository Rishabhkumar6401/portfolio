"use client";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Code2,
  Layers,
  Mail,
  ChevronRight,
  Wrench,
  Folder,
  FileJson,
  HelpCircle,
  Maximize2,
  Minus,
  Terminal,
  X,
} from "lucide-react";
import Link from "next/link";
import { hero, links } from "@/content/profile";

const files = [
  ["experience", "Experience", BriefcaseBusiness],
  ["projects", "Projects", Code2],
  ["skills", "Skills", Layers],
  ["contact", "Contact", Mail],
] as const;
const aliases: Record<string, string> = {
  work: "experience",
  yourgpt: "experience",
  stack: "skills",
  whoami: "about",
  home: "about",
  "..": "about",
  "~": "about",
  profile: "api",
  resume: "resume",
};
const commands = [
  "whoami",
  "ls",
  "experience",
  "projects",
  "skills",
  "contact",
  "api",
  "resume",
  "help",
  "clear",
];
const endpoints = [
  "/api/rishabh",
  "/api/rishabh/experience",
  "/api/rishabh/projects",
  "/api/rishabh/stack",
];
function resolve(text: string) {
  const command = text
    .trim()
    .toLowerCase()
    .replace(/^(?:cd|cat|open|curl)\s+/, "")
    .replace(/^\.\//, "")
    .replace(/(\/|\.json|\.txt|\.md|\.pdf)$/, "");
  if (endpoints.includes(command)) return "api";
  if (Object.hasOwn(aliases, command)) return aliases[command];
  if (command === "cd" || !command) return "about";
  return [...commands, "about"].includes(command) ? command : "unknown";
}
function Prompt() {
  return (
    <span className="user-host">
      rishabh<span>@</span>mac <i>~</i> <b>%</b>
    </span>
  );
}
function Request({ command }: { command: string }) {
  const requested = command
    .trim()
    .toLowerCase()
    .replace(/^curl\s+/, "")
    .replace(/\/$/, "");
  const endpoint = endpoints.includes(requested) ? requested : endpoints[0];
  const [response, setResponse] = useState("Fetching…");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const abort = new AbortController();
    const start = performance.now();
    const timer = setTimeout(() => abort.abort(), 10000);
    let active = true;
    fetch(endpoint, { cache: "no-store", signal: abort.signal })
      .then(async (r) => {
        if (!r.ok) throw Error();
        const json = await r.json();
        if (active)
          setResponse(
            "HTTP " +
              r.status +
              " OK · " +
              Math.round(performance.now() - start) +
              " ms\n" +
              JSON.stringify(json, null, 2),
          );
      })
      .catch(() => {
        if (active) setResponse("Request failed.");
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      abort.abort();
      clearTimeout(timer);
    };
  }, [attempt, endpoint]);
  return (
    <>
      <pre>{response}</pre>
      <button
        onClick={() => {
          setResponse("Fetching…");
          setAttempt(attempt + 1);
        }}
      >
        Run again ↵
      </button>
    </>
  );
}

export default function PortfolioShell(
  outputs: Record<"experience" | "skills" | "projects" | "contact", ReactNode>,
) {
  const [typing, setTyping] = useState(false);
  const [cmd, setCmd] = useState("whoami");
  const [value, setValue] = useState("");
  const [windowMode, setWindowMode] = useState("open");
  const [version, setVersion] = useState(0);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const screen = resolve(cmd);
  const listing = screen === "about" || screen === "ls";
  const fullscreen = windowMode === "large";
  function run(text: string) {
    const next = text.trim() || "ls";
    history.current = [...history.current.slice(-49), next];
    historyIndex.current = history.current.length;
    setValue("");
    setCmd(next);
    setVersion((v) => v + 1);
    const section = resolve(next);
    const hash = ["about", "ls", "unknown", "clear"].includes(section)
      ? ""
      : "#" + section;
    if (location.hash !== hash)
      window.history.pushState(
        null,
        "",
        location.pathname + location.search + hash,
      );
  }
  useEffect(() => {
    function sync() {
      setCmd(location.hash.slice(1) || "whoami");
      setValue("");
      setWindowMode("open");
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
  }, [cmd, version]);
  useEffect(() => {
    function keys(e: globalThis.KeyboardEvent) {
      if (
        document.querySelector("dialog[open]") ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey
      )
        return;
      if (e.key === "Escape") {
        setTyping(false);
        setValue("");
        setWindowMode("open");
        return;
      }
      if (
        e.target === document.body &&
        e.key.length === 1 &&
        !e.isComposing &&
        e.key.trim()
      ) {
        e.preventDefault();
        setTyping(true);
        setValue((v) => v + e.key);
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  useEffect(() => {
    if (typing) input.current?.focus();
  }, [typing]);
  function key(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      historyIndex.current = Math.max(
        0,
        Math.min(
          history.current.length,
          historyIndex.current + (e.key === "ArrowUp" ? -1 : 1),
        ),
      );
      setValue(history.current[historyIndex.current] ?? "");
    }
    if (e.key === "Tab" && !e.shiftKey && value) {
      const matches = commands.filter((c) => c.startsWith(value));
      if (matches.length === 1 && matches[0] !== value) {
        e.preventDefault();
        setValue(matches[0]);
      }
    }
    if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      run("clear");
    }
  }
  if (windowMode === "closed" || windowMode === "min")
    return (
      <button className="restore-shell" onClick={() => setWindowMode("open")}>
        <Terminal size={19} /> {windowMode === "min" ? "Restore" : "Open"}{" "}
        Terminal
      </button>
    );
  return (
    <section
      className={"mac-shell" + (fullscreen ? " maximized" : "")}
      aria-label="Interactive portfolio terminal"
    >
      <div
        className="mac-strip"
        onDoubleClick={() => setWindowMode(fullscreen ? "open" : "large")}
      >
        <div className="lights">
          <button
            aria-label="Close terminal"
            title="Close"
            onClick={() => {
              setWindowMode("closed");
              run("whoami");
            }}
          >
            <X />
          </button>
          <button
            aria-label="Minimize terminal"
            title="Minimize"
            onClick={() => setWindowMode("min")}
          >
            <Minus />
          </button>
          <button
            aria-label={fullscreen ? "Restore size" : "Maximize terminal"}
            title={fullscreen ? "Restore" : "Maximize"}
            onClick={() => setWindowMode(fullscreen ? "open" : "large")}
          >
            <Maximize2 />
          </button>
        </div>
        <span>
          <Folder size={15} fill="currentColor" />{" "}
          {typing ? "rishabh — zsh" : "rishabh — portfolio"}
        </span>
        {!listing && (
          <button
            className="back-ls"
            onClick={() => run("whoami")}
            aria-label="Back to overview"
          >
            <ArrowLeft size={15} /> Back
          </button>
        )}
      </div>
      <div
        className="terminal-scroll"
        ref={body}
        tabIndex={0}
        aria-label="Terminal output"
        onClick={(e) => {
          if (e.target === body.current && typing) input.current?.focus();
        }}
      >
        <div className="session" key={cmd + version} aria-live="polite">
          {screen !== "clear" && (
            <div className="line">
              <Prompt /> {cmd}
            </div>
          )}
          {screen === "about" && (
            <>
              <p>I’m a backend engineer in Chandigarh, India. {hero.intro}</p>
              <p>
                My daily stack is <strong>Node.js</strong>,{" "}
                <strong>TypeScript</strong>, <strong>MySQL</strong> and{" "}
                <strong>Redis</strong>.
              </p>
            </>
          )}
          {listing && (
            <>
              <div className="file-list">
                {files.map(([key, label, Icon]) => (
                  <button key={key} onClick={() => run(key)}>
                    <Icon size={18} />
                    {label}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
            </>
          )}
          {Object.hasOwn(outputs, screen) &&
            outputs[screen as keyof typeof outputs]}
          {screen === "api" && <Request command={cmd} />}
          {screen === "help" && (
            <>
              <p>Try a command or choose one below.</p>
              <div className="help-list">
                {commands
                  .filter((c) => c !== "help")
                  .map((c) => (
                    <button key={c} onClick={() => run(c)}>
                      {c}
                    </button>
                  ))}
              </div>
              <p>
                Use ↑ and ↓ for history and Tab to complete a command. Type{" "}
                <strong>curl /api/rishabh</strong> to fetch my profile. Append
                /experience, /projects or /stack for more detail.
              </p>
            </>
          )}
          {screen === "resume" && (
            <p>
              <a
                href={links.resume}
                download="Rishabh_Kumar_Backend_Engineer.pdf"
              >
                Download résumé ↓
              </a>
            </p>
          )}
          {screen === "unknown" && (
            <p>
              Command not found. Try{" "}
              <button onClick={() => run("help")}>help</button> or{" "}
              <button onClick={() => run("ls")}>ls</button>.
            </p>
          )}
        </div>
      </div>
      {!typing ? (
        <div className="shell-options">
          <Link href="/tools">
            <Wrench size={15} />
            Developer tools
          </Link>
          <button onClick={() => run("curl /api/rishabh")}>
            <FileJson size={15} />
            Profile JSON
          </button>
          <button onClick={() => setTyping(true)}>
            <Terminal size={16} />
            Type a command
          </button>
        </div>
      ) : (
        <form
          className="shell-input"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
          }}
        >
          <label htmlFor="cmd">
            <Prompt />
          </label>
          <div>
            <input
              id="cmd"
              placeholder="Try help"
              aria-label="Portfolio command"
              spellCheck={false}
              ref={input}
              maxLength={100}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={key}
            />
          </div>
          {value && <button aria-label="Run command">↵</button>}
          <button
            type="button"
            onClick={() => run("help")}
            aria-label="Command help"
          >
            <HelpCircle size={16} />
          </button>
          <button
            type="button"
            aria-label="Hide command prompt"
            onClick={() => {
              setTyping(false);
              setValue("");
            }}
          >
            <X size={16} />
          </button>
        </form>
      )}
    </section>
  );
}
