"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FiltersDrawer() {
  const { filtersOpen, setFiltersOpen, activeFilters, setActiveFilters, clearFilters } =
    useDashboardStore();

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFiltersOpen(false);
    };
    if (filtersOpen) {
      document.addEventListener("keydown", onEscape);
      return () => document.removeEventListener("keydown", onEscape);
    }
  }, [filtersOpen, setFiltersOpen]);

  return (
    <AnimatePresence>
      {filtersOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFiltersOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.2 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-slate-800 bg-slate-950 shadow-xl sm:max-w-md"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <h2 className="text-lg font-semibold text-slate-50">Filtros</h2>
              <Button variant="ghost" size="sm" onClick={() => setFiltersOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto p-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-300">Período</label>
                <Input
                  placeholder="Ex: 7d, 30d"
                  value={activeFilters.period ?? ""}
                  onChange={(e) =>
                    setActiveFilters((prev) => ({ ...prev, period: e.target.value || undefined }))
                  }
                  className="border-slate-700 bg-slate-900 text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-300">Estado</label>
                <Input
                  placeholder="Ex: Active, Resolved"
                  value={activeFilters.states?.join(", ") ?? ""}
                  onChange={(e) =>
                    setActiveFilters((prev) => ({
                      ...prev,
                      states: e.target.value
                        ? e.target.value.split(",").map((s) => s.trim())
                        : undefined,
                    }))
                  }
                  className="border-slate-700 bg-slate-900 text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-300">Tipo</label>
                <Input
                  placeholder="Ex: Bug, Task"
                  value={activeFilters.types?.join(", ") ?? ""}
                  onChange={(e) =>
                    setActiveFilters((prev) => ({
                      ...prev,
                      types: e.target.value
                        ? e.target.value.split(",").map((s) => s.trim())
                        : undefined,
                    }))
                  }
                  className="border-slate-700 bg-slate-900 text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-300">
                  Responsável
                </label>
                <Input
                  placeholder="Nomes separados por vírgula"
                  value={activeFilters.assignees?.join(", ") ?? ""}
                  onChange={(e) =>
                    setActiveFilters((prev) => ({
                      ...prev,
                      assignees: e.target.value
                        ? e.target.value.split(",").map((s) => s.trim())
                        : undefined,
                    }))
                  }
                  className="border-slate-700 bg-slate-900 text-slate-100"
                />
              </div>
            </div>
            <div className="border-t border-slate-800 p-4">
              <Button variant="secondary" className="w-full" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
