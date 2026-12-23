"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

type MonitorStats = {
  visitors: number;
  notes: number;
};

type NoteStatus = "idle" | "sending" | "sent" | "error";

const MONITOR_ENDPOINT = "/api/portfolio-monitor";
const MAX_NOTE_LENGTH = 280;

async function fetchMonitorStats(url: string): Promise<MonitorStats> {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error("Monitor unavailable");
  }

  return (await response.json()) as MonitorStats;
}

function formatCount(value: number | undefined) {
  if (typeof value !== "number") {
    return "--";
  }

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function AboutVisitorMonitor() {
  const { data, error, mutate } = useSWR<MonitorStats>(
    MONITOR_ENDPOINT,
    fetchMonitorStats,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
  );
  const visitTracked = useRef(false);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<NoteStatus>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (visitTracked.current) {
      return;
    }

    visitTracked.current = true;

    async function trackVisit() {
      try {
        const response = await fetch(MONITOR_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "visit" }),
        });

        if (!response.ok) {
          return;
        }

        const stats = (await response.json()) as MonitorStats;
        void mutate(stats, { revalidate: false });
      } catch {
        // Keep the last visible readout when the monitoring request is unavailable.
      }
    }

    void trackVisit();
  }, [mutate]);

  async function handleNoteSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = note.trim();

    if (!trimmed) {
      setStatus("error");
      setFeedback("Write a note first.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch(MONITOR_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "note", message: trimmed }),
      });
      const payload = (await response.json().catch(() => null)) as
        | MonitorStats
        | { error?: string }
        | null;

      if (
        !response.ok ||
        !payload ||
        !("visitors" in payload) ||
        !("notes" in payload)
      ) {
        const message =
          payload && "error" in payload && payload.error
            ? payload.error
            : "Could not file that note.";
        throw new Error(message);
      }

      void mutate(
        { visitors: payload.visitors, notes: payload.notes },
        { revalidate: false },
      );
      setNote("");
      setStatus("sent");
      setFeedback("Note filed. Thanks for signing the record.");
    } catch (submitError) {
      setStatus("error");
      setFeedback(
        submitError instanceof Error
          ? submitError.message
          : "Could not file that note.",
      );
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
            <span aria-hidden="true" className={`size-1.5 shrink-0 ${statusDot}`} />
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
                if (status !== "idle" && status !== "sending") {
                  setStatus("idle");
                  setFeedback("");
                }
              }}
              maxLength={MAX_NOTE_LENGTH}
              required
              autoComplete="off"
              placeholder="A note for the record"
              className="min-h-10 min-w-0 flex-1 border border-background/35 bg-transparent px-2 py-2 text-base leading-tight text-background placeholder:text-background/35 focus:border-background focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:min-h-0 sm:py-1.5 sm:text-xs"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-10 shrink-0 items-center justify-center bg-background px-2.5 py-2 text-[8px] font-semibold uppercase leading-none tracking-[0.18em] text-foreground transition-colors hover:bg-background/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-[9px]"
            >
              {status === "sending" ? "Filing..." : "File note"}
            </button>
          </div>
          <p
            aria-live="polite"
            className={`mt-1.5 min-h-[1.1em] text-[8px] font-medium leading-tight tracking-[0.02em] sm:text-[10px] ${
              status === "error" ? "text-background" : "text-background/60"
            }`}
          >
            {status === "error"
              ? feedback
              : status === "sent"
                ? feedback
                : status === "sending"
                  ? "Sending to the record..."
                  : "Notes are counted toward the live total."}
          </p>
        </form>
      </div>
    </div>
  );
}
