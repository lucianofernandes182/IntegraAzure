"use client";

import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useDashboard } from "@/context/DashboardContext";

export function Sidebar() {
  const {
    mode,
    organization,
    project,
    serverUrl,
    collection,
    pat,
    analyticsView,
    loading,
    error,
    setMode,
    setOrganization,
    setProject,
    setServerUrl,
    setCollection,
    setPat,
    setAnalyticsView,
    loadData,
    clearError,
  } = useDashboard();

  const isOnPrem = mode === "onprem";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    loadData();
  };

  return (
    <aside className="sidebar">
      <header className="shrink-0 space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-primary-400">
          Dashboard
        </p>
        <h1 className="text-xl font-semibold text-slate-50">
          Azure DevOps Analytics
        </h1>
        <p className="sidebar-subtitle text-slate-400">
          Conecte sua organização e visualize métricas.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-1 min-h-0 flex-col gap-5 overflow-auto py-1">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-400">
            Tipo de servidor
          </label>
          <Select
            value={mode}
            onChange={(e) => setMode(e.target.value as "cloud" | "onprem")}
            disabled={loading}
            aria-label="Tipo de servidor"
          >
            <option value="onprem">Servidor interno (on-premises)</option>
            <option value="cloud">Nuvem (dev.azure.com)</option>
          </Select>
        </div>

        {isOnPrem ? (
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-400">
              URL (até a coleção)
            </label>
            <Input
              placeholder="https://tfs.smarapd.com.br/tfs/SMARAPD"
              aria-label="URL do servidor"
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              disabled={loading}
            />
            <p className="text-xs text-slate-500">
              Cole a URL que você usa no navegador, sem o nome do projeto. Ex.: https://tfs.smarapd.com.br/tfs/SMARAPD
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-400">
              Organização
            </label>
            <Input
              placeholder="minha-organizacao"
              aria-label="Organização"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              disabled={loading}
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-400">
            Projeto
          </label>
          <Input
            placeholder="meu-projeto"
            aria-label="Projeto"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-400">
            Token (PAT) {isOnPrem && "(opcional no servidor interno)"}
          </label>
          <Input
            type="password"
            placeholder={isOnPrem ? "Opcional se usar autenticação Windows" : "Obrigatório na nuvem"}
            aria-label="Token PAT"
            value={pat}
            onChange={(e) => setPat(e.target.value)}
            disabled={loading}
            autoComplete="off"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-400">
            Analytics View
          </label>
          <Select
            aria-label="Analytics View"
            value={analyticsView}
            onChange={(e) => setAnalyticsView(e.target.value)}
            disabled={loading}
          >
            <option value="">Selecione uma view...</option>
          </Select>
        </div>

        {error && (
          <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-sm text-red-400">
            {error}
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          size="md"
          disabled={loading}
        >
          {loading ? "Carregando..." : "Carregar dados"}
        </Button>
      </form>

      <footer className="mt-auto shrink-0 border-t border-slate-800/60 pt-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">Dashboards</span>
          <Button variant="ghost" size="sm">
            Novo
          </Button>
        </div>
        <div className="rounded-lg border border-dashed border-slate-700/60 bg-slate-900/40 px-4 py-4 text-center">
          <p className="text-sm text-slate-500">
            Nenhum dashboard salvo.
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            Salve filtros e gráficos para reutilizar.
          </p>
        </div>
      </footer>
    </aside>
  );
}

