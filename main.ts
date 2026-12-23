// Strategy note: deterministic scarcity/seat-aware cost-plus bidding.
// Floor is 3*size+1 (lowest valid bid; lowest wins, seat 1 wins ties).
// Shade up modestly (max +3, never above ceiling) only when capacity is
// scarce relative to size, ceiling room is large, and the order is early
// (capacity still valuable later). Seat 2 shades less because it must
// undercut to win. Pass only when no valid bid exists. No randomness/clock.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Auction = {
  order: number;
  size: number;
  ceiling: number;
  capacity: number;
  seat: number;
};

function bidFor(a: Auction): string {
  const floor: number = 3 * a.size + 1;
  if (!Number.isFinite(a.size) || a.size <= 0) return "pass";
  if (a.size > a.capacity) return "pass";
  if (floor > a.ceiling) return "pass";

  const room: number = a.ceiling - floor;
  if (room <= 0) return String(floor);

  // Scarcity in (0, 1]: 1 when this order would exhaust capacity.
  const scarcity: number = a.capacity > 0 ? a.size / a.capacity : 1;
  // Early orders: preserving scarce capacity is worth a higher price.
  const orderClamped: number = Math.min(30, Math.max(1, a.order || 1));
  const earliness: number = (31 - orderClamped) / 30;
  // Seat 1 wins ties, so it can shade a little more; seat 2 must undercut.
  const seatFactor: number = a.seat === 1 ? 1 : 0.6;

  const shadeRaw: number =
    room * (0.06 + 0.3 * scarcity) * (0.55 + 0.45 * earliness) * seatFactor;
  const shade: number = Math.min(3, room, Math.floor(shadeRaw));
  const bid: number = floor + Math.max(0, shade);
  return String(Math.min(a.ceiling, bid));
}

function solve(text: string): string {
  const lines: string[] = text
    .split(/\r?\n/)
    .map((s: string) => s.trim())
    .filter((s: string) => s.length > 0);
  if (lines.length === 0) return "";
  const n: number = Math.max(0, Math.min(6000, parseInt(lines[0], 10) || 0));
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const parts: number[] = (lines[i + 1] || "")
      .split(/\s+/)
      .map((s: string) => parseInt(s, 10));
    const [order, size, ceiling, capacity, seat] = parts;
    out.push(bidFor({ order, size, ceiling, capacity, seat }));
  }
  return out.length ? out.join("\n") + "\n" : "";
}

function main(): void {
  const inputDir: string = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  if (!existsSync(inputDir)) return;
  const inputs: string[] = readdirSync(inputDir)
    .filter((name: string) => name.endsWith(".in"))
    .sort();
  for (const name of inputs) {
    const text: string = readFileSync(join(inputDir, name), "utf8");
    const outName: string = name.slice(0, -3) + ".out";
    writeFileSync(join(outputDir, outName), solve(text), "utf8");
  }
}

main();
