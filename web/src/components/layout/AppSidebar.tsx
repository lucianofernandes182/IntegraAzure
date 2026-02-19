"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Server,
  Cloud,
  ChevronLeft,
  ChevronRight,
  Settings,
  FolderKanban,
  Eye,
} from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import * as Tooltip from "@radix-ui/react-tooltip";

const SIDEBAR_WIDTH = 280;
const SIDEBAR_COLLAPSED = 80;

export function AppSidebar() {
  const { sidebarCollapsed, toggleSidebar } = useDashboardStore();
  const {
    mode,
    organization,
    project,
    serverUrl,
    pat,
    analyticsView,
    loading,
    error,
    setMode,
    setOrganization,
    setProject,
    setServerUrl,
    setPat,
    setAnalyticsView,
    loadData,
    clearError,
  } = useDashboard();

  const [showToken, setShowToken] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    loadData();
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-primary-400 truncate">
                Dashboard
              </p>
              <p className="text-sm font-semibold text-slate-50 truncate">Azure DevOps Analytics</p>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-1 min-h-0 flex-col gap-4 overflow-auto py-2">
        {!sidebarCollapsed && (
          <>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Server className="h-3.5 w-3.5" />
                Tipo de servidor
              </label>
              <Select
                value={mode}
                onChange={(e) => setMode(e.target.value as "cloud" | "onprem")}
                disabled={loading}
              >
                <option value="onprem">Servidor interno</option>
                <option value="cloud">Nuvem (dev.azure.com)</option>
              </Select>
            </div>

            {mode === "onprem" ? (
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400">URL (até a coleção)</label>
                <Input
                  placeholder="https://tfs.empresa.com/tfs/Colecao"
                  value={serverUrl}
                  onChange={(e) => setServerUrl(e.target.value)}
                  disabled={loading}
                  className="bg-slate-900/80 border-slate-700"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Cloud className="h-3.5 w-3.5" />
                  Organização
                </label>
                <Input
                  placeholder="minha-organizacao"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  disabled={loading}
                  className="bg-slate-900/80 border-slate-700"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Projeto</label>
              <Input
                placeholder="meu-projeto"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                disabled={loading}
                className="bg-slate-900/80 border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Token (PAT)</label>
              <div className="relative">
                <Input
                  type={showToken ? "text" : "password"}
                  placeholder="Opcional no servidor interno"
                  value={pat}
                  onChange={(e) => setPat(e.target.value)}
                  disabled={loading}
                  className="bg-slate-900/80 border-slate-700 pr-9"
                />
                <button
                  type="button"
                  onClick={() => setShowToken((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-400"
                  tabIndex={-1}
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Analytics View</label>
              <Select
                value={analyticsView}
                onChange={(e) => setAnalyticsView(e.target.value)}
                disabled={loading}
                className="bg-slate-900/80 border-slate-700"
              >
                <option value="">Selecione uma view...</option>
              </Select>
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Conectando..." : "Conectar"}
            </Button>
          </>
        )}
      </form>

      {!sidebarCollapsed && (
        <div className="mt-auto border-t border-slate-800 pt-4 space-y-1">
          <SidebarNavItem icon={FolderKanban} label="Dashboards salvos" />
          <SidebarNavItem icon={Settings} label="Configurações" />
        </div>
      )}
    </>
  );

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH }}
      transition={{ type: "tween", duration: 0.2 }}
      className="relative flex h-full flex-col border-r border-slate-800/60 bg-slate-950/95 shrink-0 overflow-hidden"
    >
      <div className="flex h-full flex-col p-3">
        <SidebarContent />
      </div>

      <Tooltip.Provider delayDuration={0}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button
              type="button"
              onClick={toggleSidebar}
              className="absolute -right-3 top-20 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-400 shadow hover:bg-slate-700 hover:text-slate-200"
              aria-label={sidebarCollapsed ? "Expandir menu" : "Recolher menu"}
            >
              {sidebarCollapsed ? (
                <ChevronRight className="h-3.5 w-3.5" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" />
              )}
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content side="right" className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-200">
              {sidebarCollapsed ? "Expandir menu" : "Recolher menu"}
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    </motion.aside>
  );
}

function SidebarNavItem({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  );
}
