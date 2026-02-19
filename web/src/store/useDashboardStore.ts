import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "system";

interface FilterState {
  period?: string;
  types?: string[];
  states?: string[];
  assignees?: string[];
  tags?: string[];
  sprint?: string;
  area?: string;
}

interface DashboardState {
  sidebarCollapsed: boolean;
  theme: Theme;
  filtersOpen: boolean;
  selectedWorkItemId: number | null;
  activeFilters: FilterState;
  lastUpdated: string | null;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebar: () => void;
  setTheme: (v: Theme) => void;
  setFiltersOpen: (v: boolean) => void;
  setSelectedWorkItemId: (v: number | null) => void;
  setActiveFilters: (v: FilterState | ((prev: FilterState) => FilterState)) => void;
  setLastUpdated: (v: string | null) => void;
  clearFilters: () => void;
}

const defaultFilters: FilterState = {};

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      theme: "dark",
      filtersOpen: false,
      selectedWorkItemId: null,
      activeFilters: defaultFilters,
      lastUpdated: null,
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setTheme: (v) => set({ theme: v }),
      setFiltersOpen: (v) => set({ filtersOpen: v }),
      setSelectedWorkItemId: (v) => set({ selectedWorkItemId: v }),
      setActiveFilters: (v) =>
        set((s) => ({
          activeFilters: typeof v === "function" ? v(s.activeFilters) : v,
        })),
      setLastUpdated: (v) => set({ lastUpdated: v }),
      clearFilters: () => set({ activeFilters: defaultFilters }),
    }),
    {
      name: "dashboard-ui",
      partialize: (s) => ({ theme: s.theme, sidebarCollapsed: s.sidebarCollapsed, activeFilters: s.activeFilters }),
    }
  )
);
