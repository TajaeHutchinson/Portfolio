"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

type MonitorStats = {
  visitors: number;
  notes: number;
};

type NoteStatus = "idle" | "sending" | "sent";

const MAX_NOTE_LENGTH = 280;

async function fetchMonitorStats(): Promise<MonitorStats> {
  const [visitsResponse, notesResponse] = await Promise.all([
    fetch("/api/visits"),
    fetch("/api/notes"),
  ]);

  if (!visitsResponse.ok || !notesResponse.ok) {
    throw new Error("Monitor unavailable");
  }

  const visits = await visitsResponse.json();
  const notes = await notesResponse.json();

  return {
    visitors: Number(visits.total_views),
    notes: Array.isArray(notes) ? notes.length : 0,
  };
}

function formatCount(value: number | undefined) {
  if (typeof value !== "number") {
    return "--";
  }

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function AboutVisitorMonitor() {
  const { data, error, mutate } = useSWR<MonitorStats>(
    "portfolio-monitor",
    fetchMonitorStats,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
  );

  const visitTracked = useRef(false);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<NoteStatus>("idle");

  useEffect(() => {
    if (visitTracked.current) {
      return;
    }

    visitTracked.current = true;

    async function trackVisit() {
      try {
        const response = await fetch("/api/visits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            page_path: window.location.pathname,
          }),
        });

        if (response.ok) {
          await mutate();
        }
      } catch {
        // Keep monitoring errors out of the visitor interface.
      }
    }

    void trackVisit();
  }, [mutate]);

  async function handleNoteSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const trimmed = note.trim();

    if (!trimmed || status === "sending") {
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok) {
        throw new Error("Note submission failed");
      }

      setNote("");
      setStatus("sent");

      void mutate();
    } catch (submitError) {
      console.error("Note submission failed:", submitError);
      setStatus("idle");
    }
  }

  const statusLabel = error
    ? "Monitor offline"
    : data
      ? "Monitor live"
      : "Connecting";

  const statusDot = error
    ? "bg-background/40"
    : data
      ? "animate-pulse bg-background motion-reduce:animate-none"
      : "bg-background/50";

  return (
    <div className="mt-3 sm:mt-4">
      <div className="border-2 border-foreground bg-foreground text-background">
        <div className="grid grid-cols-2 divide-x divide-background/20">
          <div className="min-w-0 px-2.5 py-3 sm:px-4 sm:py-4">
            <p className="text-[7.5px] font-semibold uppercase leading-none tracking-[0.2em] text-background/60 sm:text-[9px]">
              Visitors
            </p>
            <p className="mt-2 font-display text-[2rem] leading-[0.85] tabular-nums sm:text-[3rem]">
              {formatCount(data?.visitors)}
            </p>
            <p className="mt-1.5 text-[7.5px] font-semibold uppercase leading-none tracking-[0.14em] text-background/45 sm:text-[8px]">
              Page visits recorded
            </p>
          </div>

          <div className="min-w-0 px-2.5 py-3 sm:px-4 sm:py-4">
            <p className="text-[7.5px] font-semibold uppercase leading-none tracking-[0.2em] text-background/60 sm:text-[9px]">
              Notes received
            </p>
            <p className="mt-2 font-display text-[2rem] leading-[0.85] tabular-nums sm:text-[3rem]">
              {formatCount(data?.notes)}
            </p>
            <p className="mt-1.5 text-[7.5px] font-semibold uppercase leading-none tracking-[0.14em] text-background/45 sm:text-[8px]">
              Signed into the record
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-background/20 px-2.5 py-1.5 text-[7px] font-semibold uppercase leading-none tracking-[0.14em] text-background/60 sm:px-4 sm:py-2 sm:text-[8px] sm:tracking-[0.18em]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className={`size-1.5 shrink-0 ${statusDot}`}
            />
            {statusLabel}
          </span>
          <span className="whitespace-nowrap">Session log</span>
        </div>

        <form
          onSubmit={handleNoteSubmit}
          className="border-t border-background/20 px-2.5 py-2.5 sm:px-4 sm:py-3"
        >
          <label
            htmlFor="about-note"
            className="block text-[7.5px] font-semibold uppercase leading-none tracking-[0.2em] text-background/70 sm:text-[9px]"
          >
            Leave a note
          </label>

          <div className="mt-1.5 flex flex-col gap-1.5 sm:flex-row sm:items-stretch sm:gap-2">
            <input
              id="about-note"
              name="note"
              type="text"
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
                if (status === "sent") {
                  setStatus("idle");
                }
              }}
              maxLength={MAX_NOTE_LENGTH}
              required
              autoComplete="off"
              placeholder="drop me a note"
              className="min-h-10 min-w-0 flex-1 border border-background/35 bg-transparent px-2 py-2 text-base leading-tight text-background placeholder:text-background/35 focus:border-background focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:min-h-0 sm:py-1.5 sm:text-xs"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-10 shrink-0 items-center justify-center bg-background px-2.5 py-2 text-[8px] font-semibold uppercase leading-none tracking-[0.18em] text-foreground transition-colors hover:bg-background/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-[9px]"
            >
              {status === "sending" ? "Sending..." : "File note"}
            </button>
          </div>

          <p
            aria-live="polite"
            className="mt-1.5 min-h-[1.1em] text-[8px] font-medium leading-tight tracking-[0.02em] text-background/60 sm:text-[10px]"
          >
            {status === "sent" ? "Thanks for the note." : ""}
          </p>
        </form>
      </div>
    </div>
  );
}
