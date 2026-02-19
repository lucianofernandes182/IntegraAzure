"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  iconColor?: string;
  loading?: boolean;
}

export function KpiCard({ title, value, trend, trendUp, icon: Icon, iconColor = "text-primary-500", loading }: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-2xl border border-slate-800/60 bg-slate-900/50 p-5 shadow-sm transition-all hover:border-slate-700/60 hover:shadow-md"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 truncate">
            {title}
          </p>
          {loading ? (
            <div className="mt-2 h-8 w-20 animate-pulse rounded bg-slate-700" />
          ) : (
            <p className="mt-1 text-2xl font-bold tracking-tight text-slate-50">{value}</p>
          )}
          {trend != null && !loading && (
            <p
              className={cn(
                "mt-1 text-xs font-medium",
                trendUp === true && "text-emerald-400",
                trendUp === false && "text-sky-400"
              )}
            >
              {trend}
            </p>
          )}
        </div>
        <div className={cn("rounded-xl bg-slate-800/60 p-2.5", iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}
