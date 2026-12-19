"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Search, X, CornerDownLeft } from "lucide-react";
import type { Tool } from "@/content/tools";
import ToolIcon from "./ToolIcon";

export type ToolEntry = Pick<Tool, "slug" | "name" | "tagline"> & {
  server: boolean;
};

export default function ToolList({ tools }: { tools: ToolEntry[] }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const filtered = tools.filter((t) =>
    query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((word) =>
        [t.slug, t.name, t.tagline, t.server ? "server" : "browser local"]
          .join(" ")
          .toLowerCase()
          .includes(word),
      ),
  );
  function reset() {
    setQuery("");
    setIndex(0);
    input.current?.focus();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        !root.current?.getClientRects().length ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.isComposing
      )
        return;
      if (e.key === "/" && e.target !== input.current) {
        e.preventDefault();
        input.current?.select();
        return;
      }
      if (e.key === "Escape") {
        reset();
        return;
      }
      if (!filtered.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const next =
          (index + (e.key === "ArrowDown" ? 1 : -1) + filtered.length) %
          filtered.length;
        setIndex(next);
        input.current?.focus({ preventScroll: true });
        root.current
          .querySelectorAll("a")
          [next]?.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
      if (
        e.key === "Enter" &&
        (e.target === document.body || e.target === input.current)
      ) {
        e.preventDefault();
        router.push("/tools/" + filtered[index].slug);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [filtered, index, router]);
  return (
    <div className="tool-picker" ref={root}>
      <h1 className="tool-sr">Developer tools</h1>
      <div className="search-line">
        <Search size={22} aria-hidden="true" />
        <input
          ref={input}
          type="text"
          placeholder="Search developer tools…"
          aria-label="Search developer tools"
          value={query}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
        />
        {query ? (
          <button onClick={reset} aria-label="Clear search">
            <X size={17} />
          </button>
        ) : (
          <kbd>/</kbd>
        )}
      </div>
      <div className="tool-sr" role="status">
        {filtered.length} results. {filtered[index]?.name}
      </div>
      {[true, false].map((server) => {
        const group = filtered.filter((tool) => tool.server === server);
        if (!group.length) return null;
        return (
          <section key={String(server)}>
            <h2>
              {server ? "On my server" : "In your browser"}{" "}
              <span>{group.length}</span>
            </h2>
            <ul>
              {group.map((tool) => {
                const n = filtered.indexOf(tool);
                return (
                  <li key={tool.slug}>
                    <Link
                      href={"/tools/" + tool.slug}
                      onPointerMove={() => setIndex(n)}
                      onFocus={() => setIndex(n)}
                      className={n === index ? "picked" : ""}
                    >
                      <ToolIcon slug={tool.slug} />
                      <div>
                        <b>{tool.name}</b>
                        <p>{tool.tagline}</p>
                      </div>
                      {n === index ? (
                        <CornerDownLeft className="open-tool" />
                      ) : (
                        <ArrowRight className="open-tool" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {!filtered.length && (
        <div className="no-tools">
          <p>No matching tools.</p>
          <button onClick={reset}>Show all tools</button>
        </div>
      )}
    </div>
  );
}
