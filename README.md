# Table Mesa Research — Interactive CS Lab

A **$0/month** interactive coding & database laboratory built for the **Table Mesa Research** YouTube channel.

## Architecture Highlights
- **100% In-Browser Code Execution ($0 Server Compute / Zero Docker):**
  - **Python:** CPython 3.12 WebAssembly via Pyodide Web Worker (15s timeout & auto-reset)
  - **JavaScript:** Isolated V8 Web Worker with stdout capture & 3.5s infinite-loop termination
  - **SQL:** Client-side SQLite WebAssembly (`sql.js`) with live result tables & `EXPLAIN QUERY PLAN`
- **Editor:** Monaco Editor (VS Code core) with custom `table-mesa-dark` theme & `Ctrl+Enter` test execution
- **Hosting & Auth ($0 Azure Free Tiers):**
  - **Azure Static Web Apps (Free):** Global CDN + free SSL + built-in GitHub OAuth (`/.auth/login/github`)
  - **C# .NET 8 Isolated Azure Functions (`/api`):** Single-roundtrip T-SQL reads & transactional `MERGE` + `OPENJSON` upserts with automatic `40613` Serverless auto-pause wake retry
  - **Azure SQL Database Free Offer:** 100,000 free vCore-seconds/mo + 32 GB storage, paired with Local-First `localStorage` so the UI is always instant

## Quick Start (Frontend Only — Zero Config)
```powershell
npm install
npm run dev
```

## Deploy to Azure Free Tiers
Follow the 5-minute click-by-click checklist in [`docs/AZURE-DEPLOY.md`](./docs/AZURE-DEPLOY.md) and run [`docs/azure-sql-schema.sql`](./docs/azure-sql-schema.sql) on your free Azure SQL database.
