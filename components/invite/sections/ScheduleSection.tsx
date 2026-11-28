"use client";

import type { RefObject } from "react";
import type { ScheduleItem } from "@/data/inviteTemplates";
import ContainerReveal from "@/components/invite/ContainerReveal";
import { getTemplateAsset } from "@/lib/templateAssets";

export default function ScheduleSection({
  schedule,
  accent,
  hi,
  category,
  scrollRoot,
}: {
  schedule: ScheduleItem[];
  accent: string;
  hi: boolean;
  category: string;
  scrollRoot: RefObject<Element | null>;
}) {
  const paper = getTemplateAsset(category, "torn-paper") || getTemplateAsset("_shared", "torn-paper");

  return (
    <div className="relative mx-auto max-w-sm overflow-hidden px-2 py-4">
      <div
        className="relative rounded-sm px-4 py-6 shadow-md"
        style={{
          background: paper
            ? `url(${paper}) center/cover`
            : "linear-gradient(180deg,#f3e8d4,#e8d9c0)",
          color: "#3d2b1f",
          maskImage:
            "linear-gradient(180deg,#000 0%,#000 92%,transparent 100%), radial-gradient(ellipse at bottom, transparent 0%, #000 12%)",
          WebkitMaskImage: "linear-gradient(#000 0%, #000 88%, transparent)",
        }}
      >
        <div className="relative">
          <div
            className="absolute bottom-2 left-[3.25rem] top-2 w-px"
            style={{ background: `${accent}66` }}
            aria-hidden
          />
          <ol className="space-y-5">
            {schedule.map((item, i) => (
              <ContainerReveal key={item.title} scrollRoot={scrollRoot} delay={i * 0.1} from="left">
                <li className="relative flex gap-4">
                  <span className="w-12 shrink-0 pt-0.5 text-right text-[11px] font-semibold tabular-nums" style={{ color: accent }}>
                    {item.time}
                  </span>
                  <span
                    className="relative z-[1] mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 border"
                    style={{
                      borderColor: accent,
                      background: i === schedule.length - 1 ? accent : "#f3e8d4",
                    }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-sm font-semibold">
                      {hi ? item.titleHi : item.title}
                    </p>
                    <p className="text-xs opacity-70">{hi ? item.detailHi : item.detail}</p>
                  </div>
                </li>
              </ContainerReveal>
            ))}
          </ol>
          {/* Ornament on line */}
          <span
            className="pointer-events-none absolute left-[3.05rem] top-1/2 text-sm"
            style={{ color: accent }}
            aria-hidden
          >
            ✿
          </span>
        </div>
      </div>
    </div>
  );
}
