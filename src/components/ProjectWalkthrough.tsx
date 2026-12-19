"use client";
import { useState, useRef } from "react";
import { ArrowRight, Play, X, Check, Minus } from "lucide-react";

type Trace = { separate: boolean[]; conditional: boolean[] };
export default function ProjectWalkthrough({
  project,
}: {
  project: "ticket" | "invite";
}) {
  const ticket = project === "ticket";
  const [count, setCount] = useState(ticket ? 5 : 3);
  const [result, setResult] = useState<Trace | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const title = ticket ? "One seat left" : "One payment, many deliveries";
  async function run() {
    setRunning(true);
    setResult(null);
    setError(false);
    try {
      const response = await fetch(
        "/api/demo/trace?mode=" + project + "&count=" + count,
        { cache: "no-store", signal: AbortSignal.timeout(10000) },
      );
      if (!response.ok) throw Error();
      setResult(await response.json());
    } catch {
      setError(true);
    } finally {
      setRunning(false);
    }
  }
  return (
    <>
      <button className="trace-link" onClick={() => box.current?.showModal()}>
        {ticket ? "Simulate a booking race" : "Simulate a webhook replay"}
        <ArrowRight size={18} />
      </button>
      <dialog
        ref={box}
        aria-labelledby={project + "-title"}
        onClick={(e) => {
          if (e.target === box.current) box.current.close();
        }}
      >
        <div className="simulator">
          <div className="http-heading">
            <h2 id={project + "-title"}>{title}</h2>
            <button aria-label="Close" onClick={() => box.current?.close()}>
              <X />
            </button>
          </div>
          <p>
            {ticket
              ? "Every buyer reads the same available seat before anyone writes. Compare this with an update that checks availability and reserves the seat in one operation."
              : "A payment provider may send the same event several times. Compare handling every delivery with processing each payment ID only once."}
          </p>
          <label>
            {ticket ? "Simultaneous buyers" : "Deliveries of one event"}{" "}
            <output>{count}</output>
            <input
              aria-label={ticket ? "Buyers" : "Deliveries"}
              type="range"
              min={1}
              max={10}
              value={count}
              disabled={running}
              onChange={(e) => {
                setCount(Number(e.target.value));
                setResult(null);
              }}
            />
          </label>
          <button className="run-trace" disabled={running} onClick={run}>
            <Play size={14} fill="currentColor" />
            {running ? "Running…" : "Run simulation"}
          </button>
          <div aria-live="polite">
            {error && "Request failed. Try again."}
            {result &&
              [result.separate, result.conditional].map((row, i) => (
                <div key={i} className="race-row">
                  <div>
                    {ticket
                      ? i
                        ? "Conditional update"
                        : "Separate read and write"
                      : i
                        ? "With replay guard"
                        : "No replay guard"}
                    <b>
                      {row.filter(Boolean).length}{" "}
                      {ticket ? "sold" : "processed"}
                    </b>
                  </div>
                  <div aria-hidden="true">
                    {row.map((ok, j) => (
                      <span
                        key={j}
                        className={
                          ok ? (j ? "duplicate" : "accepted") : "ignored"
                        }
                        style={{ animationDelay: j * 0.075 + "s" }}
                      >
                        {ok ? <Check /> : <Minus />}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
          <small>
            Isolated server simulation.{" "}
            {ticket
              ? "This models one possible ordering, separate from the k6 benchmark."
              : "No real payments are made. Each run starts with a fresh set of IDs."}
          </small>
        </div>
      </dialog>
    </>
  );
}
