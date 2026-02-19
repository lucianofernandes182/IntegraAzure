import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const fakeKpis = [
  { label: "Work Items abertos", value: "128", trend: "+12 hoje", trendUp: true },
  { label: "Bugs na sprint atual", value: "32", trend: "-5 vs sprint anterior", trendUp: false },
  { label: "Lead Time médio", value: "4,2 dias", trend: "+0,3 dias", trendUp: true }
];

export function ChartsArea() {
  return (
    <section className="charts-area" aria-label="Visão geral e gráficos">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-base font-semibold text-slate-50">
          Visão geral do fluxo
        </h2>
        <div className="flex gap-3 shrink-0">
          <Button variant="secondary" size="sm">
            Reordenar
          </Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-500">
            Novo gráfico
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {fakeKpis.map((kpi) => (
          <Card key={kpi.label} className="flex flex-col gap-2 p-5">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {kpi.label}
            </span>
            <span className="text-2xl font-bold text-slate-50">
              {kpi.value}
            </span>
            <span className={`text-sm font-medium ${kpi.trendUp ? "text-emerald-400" : "text-sky-400"}`}>
              {kpi.trend}
            </span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card className="min-h-[260px] flex flex-col p-5">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-50">
              Work Items por estado
            </h3>
            <p className="mt-0.5 text-sm text-slate-500">
              Distribuição dos itens por estado.
            </p>
          </div>
          <div className="mt-auto flex min-h-[200px] flex-1 items-center justify-center rounded-lg border border-dashed border-slate-700/60 bg-slate-900/40 text-xs text-slate-500">
            Área reservada para o gráfico (ex.: barras).
          </div>
        </Card>

        <Card className="min-h-[260px] flex flex-col p-5">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-50">
              Burndown da sprint
            </h3>
            <p className="mt-0.5 text-sm text-slate-500">
              Evolução do trabalho restante ao longo dos dias.
            </p>
          </div>
          <div className="mt-auto flex min-h-[200px] flex-1 items-center justify-center rounded-lg border border-dashed border-slate-700/60 bg-slate-900/40 text-xs text-slate-500">
            Área reservada para o gráfico de linha.
          </div>
        </Card>

        <Card className="xl:col-span-2 min-h-[280px] flex flex-col p-5">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-50">
              Cumulative Flow Diagram (CFD)
            </h3>
            <p className="mt-0.5 text-sm text-slate-500">
              Visualização do fluxo acumulado por coluna ao longo do tempo.
            </p>
          </div>
          <div className="mt-auto flex min-h-[220px] flex-1 items-center justify-center rounded-lg border border-dashed border-slate-700/60 bg-slate-900/40 text-xs text-slate-500">
            Área reservada para o CFD.
          </div>
        </Card>
      </div>
    </section>
  );
}

