"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

type MonitorStats = {
  monthlyVisits: number | undefined;
  lifetimeVisits: number | undefined;
};

type NoteStatus = "idle" | "sending" | "sent";

const MAX_NOTE_LENGTH = 280;

function toCount(value: unknown) {
  const count = Number(value);

  return Number.isFinite(count) ? count : undefined;
}

async function fetchMonitorStats(): Promise<MonitorStats> {
  const response = await fetch("/api/visits");

  if (!response.ok) {
    throw new Error("Monitor unavailable");
  }

  const visits = await response.json();

  return {
    monthlyVisits: toCount(visits.monthly_views ?? visits.monthly_visits),
    lifetimeVisits: toCount(visits.total_views ?? visits.lifetime_visits),
  };
}

function formatCount(value: number | undefined) {
  if (typeof value !== "number") {
    return "--";
  }

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function AboutVisitorMonitor() {
  const { data, mutate } = useSWR<MonitorStats>(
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

  return (
    <div className="mt-3 sm:mt-4">
      <div className="border-2 border-foreground bg-foreground text-background">
        <div className="flex items-end justify-between gap-4 px-2.5 py-3 sm:px-4 sm:py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="whitespace-nowrap text-[7.5px] font-semibold uppercase leading-none tracking-[0.2em] text-background/60 sm:text-[9px]">
                Monthly visits
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#5fd38d]/30 bg-[#5fd38d]/12 px-1.5 py-1 text-[8px] font-bold uppercase leading-none tracking-[0.14em] text-[#9ff0c1] sm:gap-1.5 sm:px-2 sm:py-1.5 sm:text-[10px] sm:tracking-[0.16em]">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-[#5fd38d] sm:size-2"
                />
                Live
              </span>
            </div>
            <p className="mt-2 font-display text-[2.5rem] leading-[0.82] tabular-nums sm:text-[3.75rem]">
              {formatCount(data?.monthlyVisits)}
            </p>
            <p className="mt-1.5 text-[7.5px] font-semibold uppercase leading-none tracking-[0.14em] text-background/45 sm:text-[8px]">
              Visits this month
            </p>
          </div>

          <div className="shrink-0 pb-0.5 text-right">
            <p className="text-[7px] font-semibold uppercase leading-none tracking-[0.16em] text-background/55 sm:text-[8px]">
              Lifetime visits
            </p>
            <p className="mt-1.5 font-display text-[1.125rem] leading-none tabular-nums text-background/85 sm:text-[1.5rem]">
              {formatCount(data?.lifetimeVisits)}
            </p>
          </div>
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
              {status === "sending" ? "Sending..." : "Submit"}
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
