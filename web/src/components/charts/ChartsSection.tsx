"use client";

import { BarChart3, TrendingDown, Layers } from "lucide-react";
import { WorkItemsByStateChart } from "./WorkItemsByStateChart";
import { cn } from "@/lib/utils";

const chartCardClass = "rounded-2xl border border-slate-800/60 bg-slate-900/50 p-5 shadow-sm";

export function ChartsSection() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className={cn(chartCardClass)}>
        <div className="mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary-400" />
          <h3 className="text-sm font-semibold text-slate-50">Work Items por estado</h3>
        </div>
        <p className="mb-4 text-xs text-slate-500">Distribuição dos itens por estado atual.</p>
        <WorkItemsByStateChart />
      </div>

      <div className={cn(chartCardClass)}>
        <div className="mb-4 flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-emerald-400" />
          <h3 className="text-sm font-semibold text-slate-50">Burndown da sprint</h3>
        </div>
        <p className="mb-4 text-xs text-slate-500">Evolução do trabalho restante.</p>
        <div className="flex h-[280px] items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/30 text-sm text-slate-500">
          Em breve
        </div>
      </div>

      <div className={cn(chartCardClass, "xl:col-span-2")}>
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-5 w-5 text-amber-400" />
          <h3 className="text-sm font-semibold text-slate-50">Cumulative Flow Diagram (CFD)</h3>
        </div>
        <p className="mb-4 text-xs text-slate-500">Fluxo acumulado por coluna ao longo do tempo.</p>
        <div className="flex h-[220px] items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/30 text-sm text-slate-500">
          Em breve
        </div>
      </div>
    </div>
  );
}
