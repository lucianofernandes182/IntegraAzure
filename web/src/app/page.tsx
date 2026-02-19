"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { ChartsSection } from "@/components/charts/ChartsSection";
import { WorkItemsTable } from "@/components/workitems/WorkItemsTable";
import { FiltersDrawer } from "@/components/filters/FiltersDrawer";
import { WorkItemDetailPanel } from "@/components/workitems/WorkItemDetailPanel";

export default function HomePage() {
  return (
    <>
      <DashboardLayout>
        <div className="grid grid-cols-12 gap-6 p-6">
          <div className="col-span-12">
            <KpiGrid />
          </div>
          <div className="col-span-12">
            <ChartsSection />
          </div>
          <div className="col-span-12">
            <WorkItemsTable />
          </div>
        </div>
      </DashboardLayout>
      <FiltersDrawer />
      <WorkItemDetailPanel />
    </>
  );
}
