"use client";

import { RefreshCw, Save, Download, Filter, Sun, Moon } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";
import { useDashboard } from "@/context/DashboardContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

export function AppHeader() {
  const { filtersOpen, setFiltersOpen, lastUpdated, theme, setTheme } = useDashboardStore();
  const { loadData, loading, totalCount } = useDashboard();

  const isDark = theme === "dark" || (theme === "system" && typeof document !== "undefined");

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-800/60 bg-slate-900/80 px-6 backdrop-blur-sm">
      <div className="flex items-center gap-4 min-w-0">
        <nav className="flex items-center gap-1 text-sm text-slate-400">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-slate-200 truncate">Azure DevOps Analytics</span>
        </nav>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {lastUpdated && (
          <span className="hidden sm:inline text-xs text-slate-500">
            Atualizado: {formatDate(lastUpdated)}
          </span>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => loadData()}
          disabled={loading}
          className="gap-2"
        >
          <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          Atualizar
        </Button>
        <Button variant="ghost" size="sm" className="gap-2">
          <Save className="h-4 w-4" />
          Salvar
        </Button>
        <Button variant="ghost" size="sm" className="gap-2">
          <Download className="h-4 w-4" />
          Exportar
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setFiltersOpen(true)}
          className="gap-2"
        >
          <Filter className="h-4 w-4" />
          Filtros
        </Button>
        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          aria-label={isDark ? "Tema claro" : "Tema escuro"}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-medium text-slate-300 ml-1">
          U
        </div>
      </div>
    </header>
  );
}
