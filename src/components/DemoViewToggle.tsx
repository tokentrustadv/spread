"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export function DemoViewToggle({
  creator,
  customer,
}: {
  creator: ReactNode;
  customer: ReactNode;
}) {
  const [view, setView] = useState<"creator" | "customer">("creator");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Demo view"
        className="inline-flex rounded-input border border-line2 bg-surface p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={view === "creator"}
          onClick={() => setView("creator")}
          className={`rounded-[9px] px-4 py-2 text-sm font-semibold transition-colors ${
            view === "creator" ? "bg-hot text-white" : "text-ink hover:text-hot"
          }`}
        >
          Creator view
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "customer"}
          onClick={() => setView("customer")}
          className={`rounded-[9px] px-4 py-2 text-sm font-semibold transition-colors ${
            view === "customer" ? "bg-hot text-white" : "text-ink hover:text-hot"
          }`}
        >
          Customer view
        </button>
      </div>

      <div className="mt-6">
        <div className={view === "creator" ? "" : "hidden"}>{creator}</div>
        <div className={view === "customer" ? "" : "hidden"}>{customer}</div>
      </div>
    </div>
  );
}
