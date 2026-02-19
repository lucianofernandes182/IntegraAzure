"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { useDashboardStore } from "@/store/useDashboardStore";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export function WorkItemDetailPanel() {
  const { workItems } = useDashboard();
  const { selectedWorkItemId, setSelectedWorkItemId } = useDashboardStore();
  const item = workItems.find((i) => i.WorkItemId === selectedWorkItemId);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedWorkItemId(null);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [setSelectedWorkItemId]);

  return (
    <AnimatePresence>
      {selectedWorkItemId != null && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWorkItemId(null)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm sm:hidden"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.2 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-950 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <h2 className="text-lg font-semibold text-slate-50">
                {item ? `#${item.WorkItemId}` : "Detalhes"}
              </h2>
              <Button variant="ghost" size="sm" onClick={() => setSelectedWorkItemId(null)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {item ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Título</p>
                    <p className="mt-1 text-slate-100">{item.Title}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Tipo</p>
                      <p className="mt-1 text-slate-200">{item.WorkItemType}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Estado</p>
                      <p className="mt-1 text-slate-200">{item.State}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Criado em</p>
                      <p className="mt-1 text-slate-400">{formatDate(item.CreatedDate)}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800">
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm text-slate-200 hover:bg-slate-700/80"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Abrir no Azure DevOps
                    </a>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">Item não encontrado.</p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
