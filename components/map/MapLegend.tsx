"use client";

import { companyColors, companyLogos } from "@/data/students";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  activeCompanies: Set<string>;
  onToggle: (company: string) => void;
  onClear: () => void;
  companyCounts: Record<string, number>;
};

export default function MapLegend({
  activeCompanies,
  onToggle,
  onClear,
  companyCounts,
}: Props) {
  const entries = Object.entries(companyColors);
  const hasFilter = activeCompanies.size > 0;

  return (
    <div className="absolute bottom-8 left-4 z-[500] bg-card/85 backdrop-blur-xl border border-border rounded-2xl p-4 shadow-2xl min-w-48">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
          Entreprises
        </p>
        {hasFilter && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-[10px] text-primary hover:text-primary/70 transition-colors"
          >
            <X className="size-2.5" />
            Effacer
          </button>
        )}
      </div>

      <ul className="flex flex-col gap-0.5">
        {entries.map(([company, color]) => {
          const isActive = !hasFilter || activeCompanies.has(company);
          const count = companyCounts[company] ?? 0;
          const logoUrl = companyLogos[company];

          return (
            <li key={company}>
              <button
                onClick={() => onToggle(company)}
                className={cn(
                  "flex items-center gap-2.5 w-full rounded-lg px-1.5 py-1.5 transition-all hover:bg-white/5 cursor-pointer",
                  !isActive && "opacity-30"
                )}
              >
                {/* Logo badge */}
                <span
                  className="size-6 rounded-md border flex-shrink-0 bg-white flex items-center justify-center overflow-hidden transition-all relative"
                  style={{
                    borderColor: isActive ? `${color}80` : "transparent",
                    boxShadow: isActive ? `0 0 6px ${color}50` : "none",
                  }}
                >
                  <img
                    src={logoUrl}
                    alt=""
                    className="w-4 h-4 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fb = e.currentTarget
                        .nextElementSibling as HTMLElement | null;
                      if (fb) fb.style.display = "flex";
                    }}
                  />
                  <span
                    className="absolute inset-0 items-center justify-center text-[10px] font-bold"
                    style={{ display: "none", color }}
                  >
                    {company[0]}
                  </span>
                </span>

                <span className="text-xs font-medium text-foreground/90 text-left flex-1 truncate">
                  {company}
                </span>
                <span className="text-[10px] text-muted-foreground font-mono tabular-nums">
                  {count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
