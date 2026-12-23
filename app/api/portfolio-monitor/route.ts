import { NextResponse } from "next/server";
import {
  readPortfolioMonitorStats,
  recordPortfolioNote,
  recordPortfolioVisit,
  type PortfolioMonitorStats,
} from "@/lib/portfolio-monitor";

export const dynamic = "force-dynamic";

const MAX_NOTE_LENGTH = 280;
const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

function respond(stats: PortfolioMonitorStats) {
  return NextResponse.json(stats, { headers: NO_STORE_HEADERS });
}

function fail(message: string, status = 400) {
  return NextResponse.json(
    { error: message },
    { status, headers: NO_STORE_HEADERS },
  );
}

export async function GET() {
  return respond(readPortfolioMonitorStats());
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return fail("Invalid request body.");
  }

  if (typeof body !== "object" || body === null) {
    return fail("Invalid request body.");
  }

  const { action } = body as { action?: unknown };

  if (action === "visit") {
    return respond(recordPortfolioVisit());
  }

  if (action === "note") {
    const { message } = body as { message?: unknown };

    if (typeof message !== "string") {
      return fail("Write a note first.");
    }

    const trimmed = message.trim();

    if (trimmed.length === 0) {
      return fail("Write a note first.");
    }

    if (trimmed.length > MAX_NOTE_LENGTH) {
      return fail(`Notes are limited to ${MAX_NOTE_LENGTH} characters.`);
    }

    return respond(recordPortfolioNote(trimmed));
  }

  return fail("Unsupported action.");
}
