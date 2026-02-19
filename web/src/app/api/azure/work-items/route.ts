import { NextRequest, NextResponse } from "next/server";

const ODATA_VERSION = "v2.0";

type Mode = "cloud" | "onprem";

function buildODataUrl(mode: Mode, body: Record<string, unknown>): string | null {
  const project = String(body?.project ?? "").trim();
  if (!project) return null;

  if (mode === "onprem") {
    const serverUrl = String(body?.serverUrl ?? "").trim().replace(/\/$/, "");
    const collection = String(body?.collection ?? "").trim();
    if (!serverUrl) return null;
    if (collection) {
      return `${serverUrl}/${encodeURIComponent(collection)}/${encodeURIComponent(project)}/_odata/${ODATA_VERSION}`;
    }
    return `${serverUrl}/${encodeURIComponent(project)}/_odata/${ODATA_VERSION}`;
  }

  const org = String(body?.org ?? "").trim();
  if (!org) return null;
  return `https://analytics.dev.azure.com/${encodeURIComponent(org)}/${encodeURIComponent(project)}/_odata/${ODATA_VERSION}`;
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corpo da requisição inválido." },
      { status: 400 }
    );
  }

  const mode: Mode = body?.mode === "onprem" ? "onprem" : "cloud";
  const baseUrl = buildODataUrl(mode, body);

  if (!baseUrl) {
    if (mode === "onprem") {
      return NextResponse.json(
        { error: "Para servidor interno: informe a URL do servidor e o Projeto." },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Organização e projeto são obrigatórios." },
      { status: 400 }
    );
  }

  const pat = String(body?.pat ?? "").trim();
  const isCloud = mode === "cloud";
  const skip = Math.max(0, Number(body?.skip) || 0);
  const top = Math.min(1000, Math.max(1, Number(body?.top) || 50));
  const fromYear = Math.max(2010, Math.min(2030, Number(body?.fromYear) || 2020));

  if (isCloud && !pat) {
    return NextResponse.json(
      { error: "Token (PAT) é obrigatório para Azure DevOps na nuvem." },
      { status: 401 }
    );
  }

  const filter = `CreatedDate ge ${fromYear}-01-01Z`;
  const filterEnc = encodeURIComponent(filter);
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  if (pat) {
    const auth = Buffer.from(`:${pat}`, "utf-8").toString("base64");
    headers.Authorization = `Basic ${auth}`;
  }

  try {
    const url = `${baseUrl}/WorkItems?$count=true&$top=${top}&$skip=${skip}&$select=WorkItemId,WorkItemType,Title,State,CreatedDate&$filter=${filterEnc}&$orderby=CreatedDate desc`;
    const res = await fetch(url, { headers });

    if (!res.ok) {
      const text = await res.text();
      if (res.status === 401) {
        const hint = isCloud
          ? "Verifique: PAT válido, escopos Work Items e Analytics (Read)."
          : "Servidor interno: tente informar o PAT. Se usar autenticação Windows, acesse de um navegador já logado no mesmo domínio.";
        return NextResponse.json(
          { error: `Falha na autenticação. ${hint}` },
          { status: 401 }
        );
      }
      if (res.status === 403) {
        return NextResponse.json(
          { error: "Sem permissão. Verifique se o PAT tem acesso a Analytics." },
          { status: 403 }
        );
      }
      return NextResponse.json(
        { error: `Erro do Azure: ${res.status} - ${text.slice(0, 200)}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    let totalCount: number | undefined = data["@odata.count"];

    if (typeof totalCount !== "number") {
      const countUrl = `${baseUrl}/WorkItems?$filter=${filterEnc}&$apply=aggregate($count as Count)`;
      try {
        const countRes = await fetch(countUrl, { headers });
        if (countRes.ok) {
          const countData = await countRes.json();
          const countVal = countData.value?.[0]?.Count;
          if (typeof countVal === "number") totalCount = countVal;
        }
      } catch {
        // ignore
      }
      if (typeof totalCount !== "number") {
        totalCount = skip + (data.value?.length ?? 0);
      }
    }

    return NextResponse.json({
      workItems: data.value ?? [],
      totalCount: totalCount ?? 0,
      pageSize: top,
      skip,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro ao conectar ao Azure DevOps.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
