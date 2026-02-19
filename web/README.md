## Azure DevOps Analytics Dashboard (Next.js + Node.js)

Projeto inicial de um dashboard web para análise de dados do Azure DevOps (Analytics Views), usando Next.js (App Router) com TypeScript.

### Como rodar localmente

1. Certifique-se de ter **Node.js** (versão LTS) instalado.
2. Instale as dependências:

   ```bash
   cd web
   npm install
   ```

3. Rode o ambiente de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse `http://localhost:3000` no navegador.

### Próximos passos (alto nível)

- Implementar autenticação com Azure AD (OAuth 2.0).
- Criar API interna (rotas do Next) para falar com o Azure DevOps Analytics Views.
- Gerar filtros dinâmicos a partir do metadata da View.
- Adicionar biblioteca de gráficos (Recharts / ECharts) e começar pelos gráficos de exemplo:
  - Work Items por Estado
  - Work Items por Iteração
  - Evolução de Bugs ao longo do tempo
- Implementar salvamento de dashboards (backend + banco de dados).

