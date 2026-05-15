"use client";

import dynamic from "next/dynamic";
import { useState, useMemo, useCallback } from "react";
import type { Student } from "@/types";
import MapLegend from "./MapLegend";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-muted/20 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground">Chargement de la carte…</p>
      </div>
    </div>
  ),
});

type Props = {
  students: Student[];
};

export default function MapViewLoader({ students }: Props) {
  const [activeCompanies, setActiveCompanies] = useState<Set<string>>(
    new Set()
  );

  const toggle = useCallback((company: string) => {
    setActiveCompanies((prev) => {
      const next = new Set(prev);
      if (next.has(company)) next.delete(company);
      else next.add(company);
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => setActiveCompanies(new Set()), []);

  const filteredStudents = useMemo(
    () =>
      activeCompanies.size === 0
        ? students
        : students.filter((s) => activeCompanies.has(s.company)),
    [students, activeCompanies]
  );

  const companyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of students) {
      counts[s.company] = (counts[s.company] ?? 0) + 1;
    }
    return counts;
  }, [students]);

  return (
    <div className="relative flex-1 min-h-0">
      <MapView students={filteredStudents} />
      <MapLegend
        activeCompanies={activeCompanies}
        onToggle={toggle}
        onClear={clearFilters}
        companyCounts={companyCounts}
      />
    </div>
  );
}
