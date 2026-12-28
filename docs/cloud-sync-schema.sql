-- ============================================================================
-- Table Mesa Research Interactive Lab — Optional $0 Cloud Sync Schema
-- Compatible with Azure SQL Database Free Offer (T-SQL) & Supabase PostgreSQL
--
-- Remember:
--   1. Problem content & test cases live in static CDN files ($0 DB reads!).
--   2. Code execution runs 100% in-browser via Pyodide / V8 Worker / SQLite WASM ($0 Docker!).
--   3. This tiny 2-table schema ONLY syncs user progress & saved code drafts!
-- ============================================================================

-- ----------------------------------------------------------------------------
-- OPTION A: Azure SQL Database Free Offer (100,000 vCore-sec/mo + 32 GB Free)
-- ----------------------------------------------------------------------------
/*
CREATE TABLE dbo.Users (
    UserId          NVARCHAR(128)  NOT NULL PRIMARY KEY, -- GitHub / Google OAuth sub
    DisplayName     NVARCHAR(100)  NOT NULL,
    TotalXp         INT            NOT NULL DEFAULT 0,
    CreatedAtUtc    DATETIME2(0)   NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.UserSubmissions (
    UserId          NVARCHAR(128)  NOT NULL,
    ProblemId       NVARCHAR(80)   NOT NULL,
    Language        NVARCHAR(20)   NOT NULL, -- 'python' | 'javascript' | 'sql'
    Solved          BIT            NOT NULL DEFAULT 0,
    CodeDraft       NVARCHAR(MAX)  NULL,
    BestRuntimeMs   FLOAT          NULL,
    UpdatedAtUtc    DATETIME2(0)   NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_UserSubmissions PRIMARY KEY (UserId, ProblemId, Language),
    CONSTRAINT FK_UserSubmissions_Users FOREIGN KEY (UserId) REFERENCES dbo.Users(UserId)
);
*/

-- ----------------------------------------------------------------------------
-- OPTION B: Supabase PostgreSQL Free Tier (Always Warm + Built-In OAuth + RLS)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_submissions (
    user_id         UUID           NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    problem_id      TEXT           NOT NULL,
    language        TEXT           NOT NULL CHECK (language IN ('python', 'javascript', 'sql')),
    solved          BOOLEAN        NOT NULL DEFAULT FALSE,
    code_draft      TEXT,
    best_runtime_ms DOUBLE PRECISION,
    updated_at      TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, problem_id, language)
);

ALTER TABLE public.user_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own submissions"
    ON public.user_submissions
    FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);
