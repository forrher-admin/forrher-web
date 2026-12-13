"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

type JournalSlot = "morning" | "afternoon" | "evening";

type JournalEntry = {
  feeling: string;
  note: string;
};

type JournalState = Record<JournalSlot, JournalEntry>;

const slots: { id: JournalSlot; label: string }[] = [
  { id: "morning", label: "Morning" },
  { id: "afternoon", label: "Afternoon" },
  { id: "evening", label: "Evening" },
];

const feelings = [
  "Okay",
  "Tired",
  "Uncomfortable",
  "Calm",
  "Overwhelmed",
  "Better than earlier",
];

function storageKey() {
  const today = new Date().toISOString().slice(0, 10);
  return `forrher-day-journal-${today}`;
}

function emptyState(): JournalState {
  return {
    morning: { feeling: "", note: "" },
    afternoon: { feeling: "", note: "" },
    evening: { feeling: "", note: "" },
  };
}

function parseJournal(raw: string): JournalState {
  if (!raw) return emptyState();
  try {
    return { ...emptyState(), ...(JSON.parse(raw) as JournalState) };
  } catch {
    return emptyState();
  }
}

function subscribeJournal() {
  return () => {};
}

function getJournalSnapshot() {
  try {
    return window.localStorage.getItem(storageKey()) ?? "";
  } catch {
    return "";
  }
}

function getJournalServerSnapshot() {
  return "";
}

export function DayJournal() {
  const stored = useSyncExternalStore(
    subscribeJournal,
    getJournalSnapshot,
    getJournalServerSnapshot,
  );
  const [draft, setDraft] = useState<JournalState | null>(null);
  const [saved, setSaved] = useState(false);
  const entries = draft ?? parseJournal(stored);

  const filledCount = useMemo(
    () => slots.filter((slot) => entries[slot.id].feeling).length,
    [entries],
  );

  function update(slot: JournalSlot, patch: Partial<JournalEntry>) {
    setDraft((current) => {
      const base = current ?? parseJournal(stored);
      return {
        ...base,
        [slot]: { ...base[slot], ...patch },
      };
    });
    setSaved(false);
  }

  function save() {
    window.localStorage.setItem(storageKey(), JSON.stringify(entries));
    setSaved(true);
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-sm font-medium tracking-[0.12em] text-gold uppercase">
        Journal
      </p>
      <h2 className="mt-2 font-heading text-2xl text-mocha">
        Track how you feel today
      </h2>
      <p className="mt-2 text-base text-muted">
        A private note on this device. Use it to notice how the day changes.
        This is not a medical record.
      </p>

      <div className="mt-6 space-y-5">
        {slots.map((slot) => (
          <fieldset key={slot.id} className="rounded-xl border border-border bg-cream/40 p-4">
            <legend className="px-1 font-heading text-xl text-mocha">
              {slot.label}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {feelings.map((feeling) => {
                const selected = entries[slot.id].feeling === feeling;
                return (
                  <button
                    key={feeling}
                    type="button"
                    onClick={() => update(slot.id, { feeling })}
                    className={`forrher-press inline-flex min-h-11 items-center rounded-full border px-3.5 text-base ${
                      selected
                        ? "border-mocha bg-mocha text-on-primary"
                        : "border-border bg-surface text-text hover:border-gold hover:bg-cream"
                    }`}
                    aria-pressed={selected}
                  >
                    {feeling}
                  </button>
                );
              })}
            </div>
            <label
              htmlFor={`journal-${slot.id}`}
              className="mt-3 block text-base text-text"
            >
              Optional note
            </label>
            <textarea
              id={`journal-${slot.id}`}
              rows={2}
              value={entries[slot.id].note}
              onChange={(event) =>
                update(slot.id, { note: event.target.value.slice(0, 280) })
              }
              className="forrher-input mt-1 min-h-20 py-3"
            />
          </fieldset>
        ))}
      </div>

      <button
        type="button"
        onClick={save}
        className="forrher-press mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-mocha px-4 text-base text-on-primary hover:bg-primary-hover"
      >
        Save today’s journal
      </button>
      {saved ? (
        <p className="mt-3 text-sm text-muted" role="status">
          Saved on this device for today.
          {filledCount ? ` ${filledCount} time${filledCount === 1 ? "" : "s"} noted.` : ""}
        </p>
      ) : null}
    </section>
  );
}
