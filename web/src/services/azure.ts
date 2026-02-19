export interface WorkItem {
  WorkItemId: number;
  WorkItemType: string;
  Title: string;
  State: string;
  CreatedDate?: string;
}

export type ServerMode = "cloud" | "onprem";

export interface WorkItemsParams {
  mode: ServerMode;
  org?: string;
  project: string;
  serverUrl?: string;
  collection?: string;
  pat?: string;
  skip?: number;
  top?: number;
  fromYear?: number;
}

export interface WorkItemsResponse {
  workItems: WorkItem[];
  totalCount: number;
  pageSize: number;
  skip: number;
}

export async function fetchWorkItems(params: WorkItemsParams): Promise<WorkItemsResponse> {
  const payload =
    params.mode === "cloud"
      ? {
          mode: "cloud",
          org: params.org,
          project: params.project,
          pat: params.pat,
          skip: params.skip ?? 0,
          top: params.top ?? 100,
          fromYear: params.fromYear ?? 2020,
        }
      : {
          mode: "onprem",
          serverUrl: params.serverUrl,
          collection: params.collection,
          project: params.project,
          pat: params.pat,
          skip: params.skip ?? 0,
          top: params.top ?? 100,
          fromYear: params.fromYear ?? 2020,
        };

  const res = await fetch("/api/azure/work-items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Erro ${res.status}`);

  return {
    workItems: data.workItems ?? [],
    totalCount: data.totalCount ?? 0,
    pageSize: data.pageSize ?? 100,
    skip: data.skip ?? 0,
  };
}
