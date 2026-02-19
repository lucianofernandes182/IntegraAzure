"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDashboard } from "@/context/DashboardContext";

function formatDate(iso?: string) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch {
    return iso;
  }
}

export function TableArea() {
  const { workItems, totalCount, currentPage, pageSize, allLoaded, loading, loadData, loadPage, loadAllData } = useDashboard();

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : currentPage * pageSize + 1;
  const end = Math.min((currentPage + 1) * pageSize, totalCount || start + workItems.length - 1);
  const showPagination = !allLoaded && workItems.length > 0;
  const canLoadAll = (totalCount > pageSize || workItems.length === pageSize) && !allLoaded;
  const hasNextPage = totalCount <= 0 ? workItems.length >= pageSize : currentPage < totalPages - 1;
  const canGoToLast = totalCount > 0 && currentPage < totalPages - 1;

  return (
    <section className="table-area" aria-label="Detalhamento dos Work Items">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-50">
            Work Items
          </h2>
          <p className="text-sm text-slate-400">
            {totalCount > 0
              ? allLoaded
                ? `Exibindo todos os ${workItems.length.toLocaleString("pt-BR")} registros (a partir de 2020)`
                : `Registros a partir de 2020 • ${totalCount.toLocaleString("pt-BR")} no total`
              : "Conecte e carregue os dados para listar os Work Items."}
          </p>
        </div>
      </div>

      <Card className="mt-4 overflow-hidden border-slate-800/60 bg-slate-900/50">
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
                <thead>
                  <tr className="border-b border-slate-700/80 bg-slate-800/50">
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Tipo
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Título
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Estado
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Criado em
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {workItems.map((item, i) => (
                    <tr
                      key={item.WorkItemId}
                      className={`transition-colors hover:bg-slate-800/40 ${i % 2 === 1 ? "bg-slate-900/30" : ""}`}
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
                      <td className="px-4 py-3 text-slate-300">{item.State}</td>
                      <td className="px-4 py-3 text-slate-500">{formatDate(item.CreatedDate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {(showPagination || allLoaded) && (
              <div className="flex flex-col gap-3 border-t border-slate-800/60 bg-slate-800/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">
                  {allLoaded ? (
                    <>Exibindo todos os <span className="font-medium text-slate-300">{workItems.length.toLocaleString("pt-BR")}</span> registros</>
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
                    <Button
                      size="sm"
                      onClick={loadAllData}
                      disabled={loading}
                    >
                      Carregar todos
                    </Button>
                  )}
                  {allLoaded && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={loadData}
                      disabled={loading}
                    >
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
            <p className="text-sm text-slate-500">
              Nenhum registro nesta página.
            </p>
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
