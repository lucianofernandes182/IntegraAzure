"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDashboard } from "@/context/DashboardContext";
import { useDashboardStore } from "@/store/useDashboardStore";
import { formatDate } from "@/lib/utils";
import type { WorkItem } from "@/context/DashboardContext";

function formatDateLocal(iso?: string) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch {
    return iso;
  }
}

function StatusBadge({ state }: { state: string }) {
  const color =
    state.toLowerCase().includes("done") || state.toLowerCase().includes("closed")
      ? "bg-emerald-500/20 text-emerald-400"
      : state.toLowerCase().includes("active") || state.toLowerCase().includes("new")
        ? "bg-sky-500/20 text-sky-400"
        : "bg-slate-500/20 text-slate-300";
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${color}`}>
      {state}
    </span>
  );
}

export function WorkItemsTable() {
  const {
    workItems,
    totalCount,
    currentPage,
    pageSize,
    allLoaded,
    loading,
    loadData,
    loadPage,
    loadAllData,
  } = useDashboard();
  const { setSelectedWorkItemId } = useDashboardStore();
  const [sortKey, setSortKey] = useState<keyof WorkItem | "">("");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [search, setSearch] = useState("");

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : currentPage * pageSize + 1;
  const end = Math.min((currentPage + 1) * pageSize, totalCount || start + workItems.length - 1);
  const showPagination = !allLoaded && workItems.length > 0;
  const canLoadAll = (totalCount > pageSize || workItems.length === pageSize) && !allLoaded;
  const hasNextPage = totalCount <= 0 ? workItems.length >= pageSize : currentPage < totalPages - 1;
  const canGoToLast = totalCount > 0 && currentPage < totalPages - 1;

  const sortedItems = useMemo(() => {
    let list = [...workItems];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (i) =>
          i.Title.toLowerCase().includes(q) ||
          String(i.WorkItemId).includes(q) ||
          i.State.toLowerCase().includes(q) ||
          i.WorkItemType.toLowerCase().includes(q)
      );
    }
    if (sortKey) {
      list.sort((a, b) => {
        const av = a[sortKey as keyof WorkItem];
        const bv = b[sortKey as keyof WorkItem];
        const cmp = String(av ?? "").localeCompare(String(bv ?? ""), undefined, { numeric: true });
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return list;
  }, [workItems, search, sortKey, sortDir]);

  const toggleSort = (key: keyof WorkItem) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Work Items</h2>
          <p className="text-sm text-slate-400">
            {totalCount > 0
              ? allLoaded
                ? `Exibindo todos os ${workItems.length.toLocaleString("pt-BR")} registros`
                : `Registros a partir de 2020 • ${totalCount.toLocaleString("pt-BR")} no total`
              : "Conecte e carregue os dados para listar os Work Items."}
          </p>
        </div>
        <input
          type="search"
          placeholder="Buscar na tabela..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 max-w-xs rounded-lg border border-slate-700 bg-slate-900 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>

      <Card className="overflow-hidden border-slate-800/60 bg-slate-900/50">
        {loading ? (
          <div className="flex min-h-[200px] items-center justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
              <span className="text-sm text-slate-400">Carregando...</span>
            </div>
          </div>
        ) : workItems.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="sticky top-0 z-10 border-b border-slate-700/80 bg-slate-800/50">
                  <tr>
                    {[
                      { key: "WorkItemId" as const, label: "ID" },
                      { key: "WorkItemType" as const, label: "Tipo" },
                      { key: "Title" as const, label: "Título" },
                      { key: "State" as const, label: "Estado" },
                      { key: "CreatedDate" as const, label: "Criado em" },
                    ].map(({ key, label }) => (
                      <th
                        key={key}
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400"
                      >
                        <button
                          type="button"
                          onClick={() => toggleSort(key)}
                          className="flex items-center gap-1 hover:text-slate-200"
                        >
                          {label}
                          {sortKey === key && (sortDir === "asc" ? " ↑" : " ↓")}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {sortedItems.map((item) => (
                    <tr
                      key={item.WorkItemId}
                      onClick={() => setSelectedWorkItemId(item.WorkItemId)}
                      className="cursor-pointer transition-colors hover:bg-slate-800/40"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">
                        {item.WorkItemId}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex rounded-full bg-slate-700/60 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                          {item.WorkItemType}
                        </span>
                      </td>
                      <td className="max-w-[320px] truncate px-4 py-3 text-slate-200" title={item.Title}>
                        {item.Title}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge state={item.State} />
                      </td>
                      <td className="px-4 py-3 text-slate-500">
                        {formatDateLocal(item.CreatedDate)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {(showPagination || allLoaded) && (
              <div className="flex flex-col gap-3 border-t border-slate-800/60 bg-slate-800/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">
                  {allLoaded ? (
                    <>
                      Exibindo todos os{" "}
                      <span className="font-medium text-slate-300">
                        {workItems.length.toLocaleString("pt-BR")}
                      </span>{" "}
                      registros
                    </>
                  ) : (
                    <>
                      <span className="font-medium text-slate-300">
                        {start.toLocaleString("pt-BR")}–{end.toLocaleString("pt-BR")}
                      </span>{" "}
                      de {totalCount > 0 ? totalCount.toLocaleString("pt-BR") : "—"} registros
                    </>
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {canLoadAll && (
                    <Button size="sm" onClick={loadAllData} disabled={loading}>
                      Carregar todos
                    </Button>
                  )}
                  {allLoaded && (
                    <Button variant="secondary" size="sm" onClick={loadData} disabled={loading}>
                      Voltar à paginação
                    </Button>
                  )}
                  {showPagination && (
                    <>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => loadPage(0)}
                        disabled={currentPage === 0 || loading}
                      >
                        Primeira
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => loadPage(currentPage - 1)}
                        disabled={currentPage === 0 || loading}
                      >
                        Anterior
                      </Button>
                      <span className="min-w-[90px] text-center text-sm text-slate-400">
                        Pág. {currentPage + 1} {totalCount > 0 ? `de ${totalPages}` : ""}
                      </span>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => loadPage(currentPage + 1)}
                        disabled={!hasNextPage || loading}
                      >
                        Próxima
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => loadPage(Math.max(0, totalPages - 1))}
                        disabled={!canGoToLast || loading}
                      >
                        Última
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-700/60 bg-slate-900/30 py-12 text-center">
            <p className="text-sm text-slate-500">Nenhum registro nesta página.</p>
            <p className="text-xs text-slate-600">
              Informe servidor e projeto na barra lateral e clique em Carregar dados.
            </p>
            <Button variant="secondary" size="sm" onClick={loadData}>
              Carregar dados
            </Button>
          </div>
        )}
      </Card>
    </section>
  );
}
