import { NextRequest } from "next/server";

// Isolated, deterministic examples. No production state, provider calls or visitor data.
export function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get("mode");
  const n = Number(request.nextUrl.searchParams.get("count"));
  if (
    !Number.isInteger(n) ||
    n < 1 ||
    n > 10 ||
    !["ticket", "invite"].includes(mode ?? "")
  ) {
    return Response.json(
      { error: "Choose a demo and a count from 1 to 10." },
      { status: 400 },
    );
  }
  if (mode === "ticket") {
    // Worst-case interleaving: all read before any writes. Compare to a single
    // conditional update, represented by the uninterrupted check and decrement.
    let stock = 1;
    const snapshots = Array.from({ length: n }, () => stock);
    const separate = snapshots.map((available) => {
      if (available < 1) return false;
      stock = available - 1;
      return true;
    });
    stock = 1;
    const conditional = snapshots.map(() => {
      if (stock < 1) return false;
      stock--;
      return true;
    });
    return Response.json({ separate, conditional });
  }
  const processed = new Set<string>();
  const events = Array.from({ length: n }, () => "payment_example");
  const separate = events.map(() => true);
  const conditional = events.map((id) => {
    if (processed.has(id)) return false;
    processed.add(id);
    return true;
  });
  return Response.json({ separate, conditional });
}
