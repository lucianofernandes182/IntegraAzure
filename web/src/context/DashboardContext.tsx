"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { useDashboardStore } from "@/store/useDashboardStore";

export interface WorkItem {
  WorkItemId: number;
  WorkItemType: string;
  Title: string;
  State: string;
  CreatedDate?: string;
}

export type ServerMode = "cloud" | "onprem";

const PAGE_SIZE = 100;
const MAX_PAGE_SIZE = 1000;

interface DashboardContextType {
  mode: ServerMode;
  organization: string;
  project: string;
  serverUrl: string;
  collection: string;
  pat: string;
  analyticsView: string;
  workItems: WorkItem[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  allLoaded: boolean;
  loading: boolean;
  error: string | null;
  setMode: (v: ServerMode) => void;
  setOrganization: (v: string) => void;
  setProject: (v: string) => void;
  setServerUrl: (v: string) => void;
  setCollection: (v: string) => void;
  setPat: (v: string) => void;
  setAnalyticsView: (v: string) => void;
  loadData: () => Promise<void>;
  loadPage: (page: number) => Promise<void>;
  loadAllData: () => Promise<void>;
  clearError: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ServerMode>("onprem");
  const [organization, setOrganization] = useState("");
  const [project, setProject] = useState("");
  const [serverUrl, setServerUrl] = useState("");
  const [collection, setCollection] = useState("");
  const [pat, setPat] = useState("");
  const [analyticsView, setAnalyticsView] = useState("");
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(PAGE_SIZE);
  const [allLoaded, setAllLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buildPayload = useCallback(
    (skip: number, top: number) => {
      const proj = project.trim();
      const token = pat.trim();
      const base =
        mode === "cloud"
          ? { mode: "cloud" as const, org: organization.trim(), project: proj, pat: token }
          : {
              mode: "onprem" as const,
              serverUrl: serverUrl.trim().replace(/\/$/, ""),
              collection: collection.trim() || undefined,
              project: proj,
              pat: token || undefined,
            };
      return { ...base, skip, top, fromYear: 2020 };
    },
    [mode, organization, project, serverUrl, collection, pat]
  );

  const loadData = useCallback(async () => {
    const proj = project.trim();
    const token = pat.trim();

    if (!proj) {
      setError("Informe o Projeto.");
      return;
    }

    if (mode === "cloud") {
      const org = organization.trim();
      if (!org) {
        setError("Informe a Organização.");
        return;
      }
      if (!token) {
        setError("Para Azure na nuvem, informe o Token (PAT).");
        return;
      }
    }

    if (mode === "onprem") {
      if (!serverUrl.trim()) {
        setError("Informe a URL do servidor.");
        return;
      }
    }

    setLoading(true);
    setError(null);
    setCurrentPage(0);
    setAllLoaded(false);

    try {
      const payload = buildPayload(0, PAGE_SIZE);
      const res = await fetch("/api/azure/work-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || `Erro ${res.status}`);
        return;
      }

      setWorkItems(data.workItems ?? []);
      setTotalCount(data.totalCount ?? 0);
      useDashboardStore.getState().setLastUpdated(new Date().toISOString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }, [mode, organization, project, serverUrl, collection, pat, buildPayload]);

  const loadPage = useCallback(
    async (page: number) => {
      const skip = page * PAGE_SIZE;
      setLoading(true);
      setError(null);
      setCurrentPage(page);
      setAllLoaded(false);
      try {
        const payload = buildPayload(skip, PAGE_SIZE);
        const res = await fetch("/api/azure/work-items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || `Erro ${res.status}`);
          return;
        }
        setWorkItems(data.workItems ?? []);
        if (typeof data.totalCount === "number") setTotalCount(data.totalCount);
        useDashboardStore.getState().setLastUpdated(new Date().toISOString());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao carregar dados.");
      } finally {
        setLoading(false);
      }
    },
    [buildPayload]
  );

  const loadAllData = useCallback(async () => {
    const proj = project.trim();
    const token = pat.trim();
    if (!proj) {
      setError("Informe o Projeto.");
      return;
    }
    if (mode === "cloud" && !token) {
      setError("Para Azure na nuvem, informe o Token (PAT).");
      return;
    }
    if (mode === "onprem" && !serverUrl.trim()) {
      setError("Informe a URL do servidor.");
      return;
    }

    setLoading(true);
    setError(null);
    setCurrentPage(0);
    setAllLoaded(true);

    const all: WorkItem[] = [];
    let skip = 0;
    let total = 0;
    const chunkSize = MAX_PAGE_SIZE;

    try {
      while (true) {
        const payload = buildPayload(skip, chunkSize);
        const res = await fetch("/api/azure/work-items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || `Erro ${res.status}`);
          setWorkItems([]);
          setTotalCount(0);
          return;
        }
        const items = data.workItems ?? [];
        if (typeof data.totalCount === "number") total = data.totalCount;
        all.push(...items);
        if (items.length < chunkSize) break;
        skip += chunkSize;
        if (total > 0 && skip >= total) break;
      }

      setWorkItems(all);
      setTotalCount(total > 0 ? total : all.length);
      useDashboardStore.getState().setLastUpdated(new Date().toISOString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar dados.");
      setWorkItems([]);
    } finally {
      setLoading(false);
    }
  }, [mode, organization, project, serverUrl, collection, pat, buildPayload]);

  const clearError = useCallback(() => setError(null), []);

  return (
    <DashboardContext.Provider
      value={{
        mode,
        organization,
        project,
        serverUrl,
        collection,
        pat,
        analyticsView,
        workItems,
        totalCount,
        currentPage,
        pageSize,
        allLoaded,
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
        loadPage,
        loadAllData,
        clearError,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard deve ser usado dentro de DashboardProvider");
  return ctx;
}
