"use client";
import { useState } from "react";

const ALL = ["Slack", "Gmail", "Google Drive", "Notion", "Figma", "Google Calendar", "Asana", "Trello"];

export default function Vote() {
  const [picks, setPicks] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const full = picks.length >= 3;
  if (sent) {
    return (
      <div role="status" className="fade-up flex flex-col gap-2.5">
        <span className="serif text-[34px] leading-tight">Thanks. Noted: {picks.join(", ")}.</span>
        <span className="text-[15px] leading-relaxed text-ink-2">On the live product this would go to the Veylo team.</span>
        <button type="button" className="btn-ghost self-start" onClick={() => setSent(false)}>Change my picks</button>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Integrations to vote for" className="flex flex-wrap gap-2">
        {ALL.map((n) => {
          const on = picks.includes(n);
          return (
            <button key={n} type="button" className="chip" aria-pressed={on} disabled={full && !on}
              onClick={() => setPicks(on ? picks.filter((p) => p !== n) : [...picks, n])}>{n}</button>
          );
        })}
      </div>
      <span className="text-sm text-muted" aria-live="polite">{picks.length} of 3 picked</span>
      <button type="button" className="btn self-start" disabled={!picks.length} onClick={() => setSent(true)}>Send my picks</button>
      <span className="text-[13px] text-[#5b6a60]">Demonstration: picks are not stored.</span>
    </div>
  );
}
