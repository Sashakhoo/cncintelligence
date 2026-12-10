"use client";

import { useState } from "react";
import { IconArrowDown, IconArrowBackUp, IconPlus } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";

type Industries = SiteContent["industries"];

/** Industry card that flips to show a problem and the solution we proposed. */
export function IndustryCard({
  item,
  labels,
  index,
}: {
  item: Industries["items"][number];
  labels: Industries["labels"];
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const Icon = getIcon(item.icon);
  const backId = `industry-back-${index}`;

  return (
    <div className="flip-card group relative h-full" data-flipped={flipped}>
      <button
        type="button"
        aria-expanded={flipped}
        aria-controls={backId}
        onClick={() => setFlipped((f) => !f)}
        className="focus-visible:outline-fg absolute inset-0 z-10 cursor-pointer rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span className="sr-only">
          {item.label}: {flipped ? labels.close : labels.open}
        </span>
      </button>

      <div className="flip-inner h-full">
        {/* Front */}
        <div
          aria-hidden={flipped}
          className="flip-front border-line bg-panel/70 group-hover:border-fg/40 flex flex-col items-center rounded-[var(--radius-card)] border p-5 text-center transition-colors sm:p-6"
        >
          <h3 className="text-base font-semibold">{item.label}</h3>
          <Icon
            size={72}
            stroke={0.9}
            aria-hidden="true"
            className="text-fg/70 group-hover:text-mint my-auto shrink-0 transition-colors"
          />
          <span className="label-mono text-muted group-hover:text-fg flex items-center gap-2 transition-colors">
            <span
              className={
                item.real
                  ? "bg-mint size-1.5 rounded-full"
                  : "border-muted size-1.5 rounded-full border"
              }
            />
            {item.real ? labels.real : labels.typical}
            <IconPlus size={14} aria-hidden="true" className="flip-plus" />
          </span>
        </div>

        {/* Back */}
        <div
          id={backId}
          aria-hidden={!flipped}
          className="flip-back theme-navy text-fg flex flex-col rounded-[var(--radius-card)] p-5 text-left sm:p-6"
        >
          <p className="label-mono text-muted flex items-center justify-between gap-2">
            <span>{item.label}</span>
            <IconArrowBackUp size={16} aria-hidden="true" />
          </p>
          <p className="label-mono text-amber mt-4">{labels.problem}</p>
          <p className="text-muted mt-1 text-[14px] leading-relaxed">{item.problem}</p>
          <IconArrowDown size={18} aria-hidden="true" className="text-mint my-3" />
          <p className="label-mono text-mint">
            {item.real ? labels.solution : labels.typicalSolution}
          </p>
          <p className="mt-1 text-[14px] leading-relaxed">{item.solution}</p>
          <p className="label-mono text-muted mt-auto pt-4">
            {item.real ? labels.real : labels.typical}
          </p>
        </div>
      </div>
    </div>
  );
}
