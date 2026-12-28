# Step-by-Step Azure Free-Tier Deployment Guide ($0/Month)

Everything in `F:\AgyProjects\TableMesaResearchWebsite` is pre-configured for:
- **Azure Static Web Apps (Free Plan)** — Global CDN, free SSL, up to 2 custom domains, **built-in GitHub OAuth**, and **Managed C# .NET 8 Isolated Azure Functions (`/api`)**
- **Azure SQL Database (Free Offer)** — **100,000 free vCore-seconds/month**, 32 GB data, 32 GB backup (lifetime free)
- **In-Browser Code Execution** — Python (Pyodide WASM), C# 12 (.NET 8 Roslyn WASM), JavaScript (V8 Web Worker), and SQL (SQLite WASM)

Total setup time: **~10 minutes**.

---

## Step 1: Push Your Project to a GitHub Repository (2 minutes)

1. Go to [github.com/new](https://github.com/new) and create a new repository (e.g., `table-mesa-research-lab` — **Private** or **Public** both work with Azure Static Web Apps Free).
   * Leave **"Add a README"** and **".gitignore"** unchecked (we already have both!).
2. Open PowerShell in `F:\AgyProjects\TableMesaResearchWebsite` and push:

```powershell
cd F:\AgyProjects\TableMesaResearchWebsite
git init
git branch -M main
git add .
git commit -m "Initial commit: Table Mesa Research Interactive CS Lab (SPA + C# API + Roslyn WASM)"
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/table-mesa-research-lab.git
git push -u origin main
```

> **Note about `public/csharp-runner/_framework/`:** Your pre-built `.NET 8 + Roslyn` WebAssembly files are ~21 MB total (largest single file is `6.5 MB`, well under GitHub's limits), so they push cleanly via normal git and deploy fast with zero extra CI build steps!

---

## Step 2: Create Your Free Azure SQL Database (3 minutes)

1. Sign in to [portal.azure.com](https://portal.azure.com).
2. In the top search bar, type **SQL databases** -> click **+ Create**.
3. **Apply the Free Offer:**
   * At the top of the **Basics** tab, look for the banner **"Want to try Azure SQL Database for free?"** and click **Apply offer**.
   * Confirm the summary shows **100,000 vCore seconds / month** and **32 GB data / backup free**.
4. **Project & Database Details:**
   * **Resource group:** Click **Create new** -> `rg-table-mesa-lab`
   * **Database name:** `TableMesaLab`
   * **Server:** Click **Create new**:
     * **Server name:** e.g. `sql-table-mesa-lab` (must be globally unique lowercase)
     * **Location:** Pick the Azure region closest to you (e.g. `West US 2` or `Central US`)
     * **Authentication method:** Select **Use SQL authentication** (or **Use both SQL and Microsoft Entra**)
     * **Server admin login / password:** Choose a strong admin username & password and save them!
5. **CRITICAL COST GUARDRAIL (Zero Surprise Bills!):**
   * Still on the **Basics** tab, find **Behavior when free limit reached**.
   * Select: **`Auto-pause database until next month`**
   * **Do NOT** select *"Continue using database for additional charges"* (you cannot switch back for the rest of that month!).
   * With **Auto-pause**, even if a YouTube video goes viral and hits 100,000 vCore-seconds, Azure pauses the DB at \$0 and your website stays 100% functional via browser `localStorage` until the 1st of the next month.
6. **Networking Tab (CRITICAL so your C# Functions can reach SQL!):**
   * **Connectivity method:** `Public endpoint`
   * **Firewall rules:**
     * **Allow Azure services and resources to access this server:** **`Yes`**
     * **Add current client IP address:** **`Yes`** *(lets you run the schema script in Step 3)*
7. Click **Review + create** -> **Create** (takes ~2 minutes to provision).

---

## Step 3: Create the 3 T-SQL Tables (1 minute)

1. Once deployment completes, click **Go to resource** to open `TableMesaLab`.
2. In the left sidebar, click **Query editor (preview)** and sign in with your SQL admin login/password (or connect using SSMS).
3. Open [`docs/azure-sql-schema.sql`](./azure-sql-schema.sql), copy the entire script, paste it into the Query Editor, and click **Run**.
4. Verify the bottom verification query lists `Users`, `UserSolvedProblems`, and `UserDrafts` (all with `RowCount = 0`).
5. **IMPORTANT:** Close the Query Editor tab (and disconnect SSMS if you used it)! Leaving an active SSMS connection open prevents Azure SQL's 15-minute idle auto-pause and burns through free vCore-seconds.
6. In the left sidebar, click **Connection strings** -> **ADO.NET (SQL authentication)** -> copy the connection string and replace `{your_password}` with your real password. Keep it handy for Step 5!

---

## Step 4: Create the Azure Static Web App & Connect GitHub (2 minutes)

1. In the Azure Portal top search bar, type **Static Web Apps** -> click **+ Create**.
2. On the **Basics** tab:
   * **Resource group:** Select `rg-table-mesa-lab`
   * **Name:** `swa-table-mesa-lab`
   * **Plan type:** **`Free`** (\$0/month — 100 GB bandwidth, 1M managed C# Function calls, free SSL, built-in GitHub login)
   * **Region for Azure Functions API:** Pick the **same region** as your SQL Server (lowest latency!)
   * **Source:** **`GitHub`** -> click **Sign in with GitHub** and authorize Azure
   * **Organization / Repository / Branch:** Select your account, `table-mesa-research-lab`, and `main`
3. Under **Build Details**:
   * **Build Presets:** **`Custom`**
   * **App location:** `/`
   * **Api location:** `api`
   * **Output location:** `dist`
4. Click **Review + create** -> **Create**.

> **Tiny GitHub Actions Tip:** Azure automatically commits its own workflow file to `.github/workflows/azure-static-web-apps-<random>.yml` and adds the `AZURE_STATIC_WEB_APPS_API_TOKEN` secret to your repo. Because we already included `.github/workflows/azure-static-web-apps.yml`, pull your repo locally (`git pull`) and delete whichever duplicate workflow you don't want (keeping the one Azure generated, which already matches its secret name!).

---

## Step 5: Configure Your Azure SQL Connection String (1 minute)

1. Open your new **Static Web App** (`swa-table-mesa-lab`) in the Azure Portal.
2. In the left sidebar, go to **Settings -> Environment variables**.
3. Under **Application settings** (Production), click **+ Add**:
   * **Name:** `SqlConnectionString`
   * **Value:** *(paste your ADO.NET connection string from Step 3 with your real password)*
4. Click **Apply** -> **Save**.

---

## Step 6: GitHub OAuth Hookup — Zero Extra Setup Needed!

Good news: **You do NOT need to register a GitHub OAuth App, Client ID, or Client Secret!**

Azure Static Web Apps (Free Plan) includes **preconfigured GitHub Authentication** built into the platform automatically:
* **`/.auth/login/github`** — Our header **Sign In** button redirects here; Azure handles the entire GitHub OAuth handshake and sets a secure, HTTP-only session cookie.
* **`/.auth/me`** — Our React app calls this on load (`src/storage/azureAuth.ts`) to display `@your_github_username` and enable background Azure SQL sync.
* **`/.auth/logout`** — Our Sign Out icon clears the session cookie cleanly.
* **`x-ms-client-principal`** — Azure automatically injects the cryptographically verified user identity header into `/api/progress`, which our C# `StaticWebAppsAuth.cs` reads safely!

*(If you ever want **Microsoft login** too, `/.auth/login/aad` is also preconfigured for free. Adding **Google OAuth** later requires upgrading SWA to the Standard plan at ~\$9/mo and creating a Google Cloud OAuth Client ID.)*

---

## Step 7: Optional Custom Domain (Free SSL Included!)

Want to host at `lab.tablemesaresearch.com` (or your own domain)?
1. In your Static Web App -> **Settings -> Custom domains** -> click **+ Add** -> **Custom domain on other DNS**.
2. Enter `lab.tablemesaresearch.com`, copy the `CNAME` record Azure gives you, and add it in your DNS registrar (Namecheap, Cloudflare, GoDaddy, etc.).
3. Wait ~5 minutes — Azure automatically provisions and auto-renews a free TLS/SSL certificate, and GitHub OAuth (`/.auth/login/github`) automatically works on your custom domain too!

---

## Step 8: 4-Point Production Verification Checklist

Once your GitHub Actions deploy finishes (green checkmark in your repo's **Actions** tab), open `https://<your-app>.azurestaticapps.net`:

1. **API Health Check:** Visit `https://<your-app>.azurestaticapps.net/api/health`
   * Expected JSON: `{"status":"ok","runtime":"dotnet-8-isolated","databaseConfigured":true,...}`
   * *(Note: `/api/health` intentionally does NOT touch SQL so uptime pings never wake your DB!)*
2. **Test In-Browser C# 12 + SQL:**
   * Open **Ep. 1**, switch language to **C# 12 (.NET 8 Roslyn WASM)**, load the solution, and click **Run & Test** -> confirm **ALL 3 TESTS PASSED**.
   * Open **Ep. 60**, load the SQL solution, and confirm the result table + `EXPLAIN QUERY PLAN` render.
3. **Test GitHub Sign-In & Azure SQL Sync:**
   * Click **Sign In** in the top-right header -> authorize GitHub -> you'll return signed in as `@your_username`.
   * If Azure SQL was asleep after 15 min idle, you'll see an amber **`Waking SQL…`** pill for ~20–40 seconds while you keep browsing uninterrupted, then it turns green (**`Azure Synced`**)!
   * Solve a lab, open a private/incognito browser window, sign in with GitHub there, and watch your solved labs & XP sync straight from Azure SQL!
4. **Verify Rows in T-SQL (optional):**
   * Run `SELECT * FROM dbo.Users; SELECT * FROM dbo.UserSolvedProblems;` in Azure Query Editor — then close the tab when finished!

---

## Quick Troubleshooting

| Symptom | Cause & Fix |
| :--- | :--- |
| **`Waking SQL…` stays for 30–50s on first sign-in** | Normal! Azure SQL Free auto-pauses after 15 min of inactivity. Our C# API (`SqlProgressRepository.cs`) automatically retries SQL error `40613`, and the UI stays 100% responsive via `localStorage`. |
| **`500` on `/api/progress` + SQL error `40615`** | Firewall rule missing: in Azure SQL Server -> **Networking**, make sure **Allow Azure services and resources to access this server** is checked (`Yes`). |
| **`503` "missing SqlConnectionString"** | Double-check the exact casing `SqlConnectionString` under Static Web App -> **Environment variables** and click **Apply**. |
| **GitHub Actions shows two deployments per push** | Azure auto-added its own `.github/workflows/azure-static-web-apps-*.yml`. Delete our template `.github/workflows/azure-static-web-apps.yml` so only Azure's workflow runs. |
| **Updating the C# WASM runner later** | Edit `csharp-runner/`, run `dotnet publish csharp-runner\TableMesa.CSharpRunner.csproj -c Release -o csharp-runner\publish`, copy `_framework/*` (excluding `*.gz`, `*.br`) into `public/csharp-runner/_framework/`, and push! |
