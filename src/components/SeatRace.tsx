"use client";

import { useState } from "react";

// A deterministic walkthrough, not a database benchmark. Both buyers start at once.
export default function SeatRace() {
  const [step, setStep] = useState(0);
  const events = [
    ["Two buyers. One seat left.", "Two buyers. One seat left."],
    ["A reads 1. B reads 1.", "Both try to claim the seat."],
    ["A writes 0 and gets a ticket.", "A updates one row and gets a ticket."],
    [
      "B writes 0 using the old count and gets a ticket too.",
      "B’s update checks the new count, 0. No row changes, so B sees sold out.",
    ],
  ];
  return (
    <details className="race">
      <summary>Try it · Two buyers, one seat</summary>
      <p>
        Step through the same purchase with two booking strategies. This is an
        illustration of the race condition.
      </p>
      <div aria-live="polite">
        {["Separate read and write", "Atomic update"].map((label, i) => (
          <div className="track" key={label}>
            <strong>{label}</strong>
            <div
              className="tickets"
              aria-label={
                "Tickets issued: " +
                (step < 2 ? 0 : step === 3 && i === 0 ? 2 : 1)
              }
            >
              {step < 2
                ? "No sales"
                : step === 3 && i === 0
                  ? "2 sold!"
                  : "1 sold"}
            </div>
            <p>{events[step][i]}</p>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setStep((step + 1) % 4)}>
        {["Start race", "Process buyer A", "Process buyer B", "Replay"][step]} →
      </button>
      {step === 3 && (
        <p>
          The second strategy makes the stock check part of the update. Only
          issue a ticket when the update succeeds.
        </p>
      )}
    </details>
  );
}
