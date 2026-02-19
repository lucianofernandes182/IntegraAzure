"use client";

import { FolderOpen, Bug, Clock, TrendingUp, CheckCircle } from "lucide-react";
import { KpiCard } from "./KpiCard";
import { useDashboard } from "@/context/DashboardContext";

const kpiConfig = [
  { key: "open", title: "Work Items Abertos", icon: FolderOpen, iconColor: "text-primary-400" },
  { key: "bugs", title: "Bugs na Sprint", icon: Bug, iconColor: "text-rose-400" },
  { key: "leadtime", title: "Lead Time Médio", icon: Clock, iconColor: "text-amber-400" },
  { key: "throughput", title: "Throughput", icon: TrendingUp, iconColor: "text-emerald-400" },
  { key: "completed", title: "Concluídos na Sprint", icon: CheckCircle, iconColor: "text-sky-400" },
];

const mockValues: Record<string, { value: string; trend?: string; trendUp?: boolean }> = {
  open: { value: "128", trend: "↑ 12% vs semana anterior", trendUp: true },
  bugs: { value: "32", trend: "↓ 5 vs sprint anterior", trendUp: false },
  leadtime: { value: "4,2 dias", trend: "+0,3 dias", trendUp: false },
  throughput: { value: "24", trend: "↑ 8%", trendUp: true },
  completed: { value: "18", trend: "esta semana" },
};

export function KpiGrid() {
  const { workItems, totalCount, loading } = useDashboard();
  const hasData = workItems.length > 0 || totalCount > 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {kpiConfig.map((kpi, i) => {
        const mock = mockValues[kpi.key];
        const value =
          hasData && kpi.key === "open" ? String(totalCount || workItems.length) : mock.value;
        return (
          <KpiCard
            key={kpi.key}
            title={kpi.title}
            value={value}
            trend={mock.trend}
            trendUp={mock.trendUp}
            icon={kpi.icon}
            iconColor={kpi.iconColor}
            loading={loading && i === 0}
          />
        );
      })}
    </div>
  );
}
