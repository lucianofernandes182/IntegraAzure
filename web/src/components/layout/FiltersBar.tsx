import { Button } from "@/components/ui/button";

export function FiltersBar() {
  return (
    <section className="filters-area" aria-label="Filtros dinâmicos">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-0.5 min-w-0">
          <h2 className="text-base font-semibold text-slate-50">
            Filtros dinâmicos
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Campos carregados da Analytics View: período, tipo, estado, responsável.
          </p>
        </div>

        <div className="flex shrink-0 gap-3 flex-wrap">
          <Button variant="secondary" size="sm">
            Limpar filtros
          </Button>
          <Button size="sm">
            Salvar conjunto
          </Button>
        </div>
      </div>
    </section>
  );
}

