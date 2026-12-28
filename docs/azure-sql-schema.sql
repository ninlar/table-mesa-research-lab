-- ============================================================================
-- Table Mesa Research Interactive CS Lab — Azure SQL Database Schema (T-SQL)
-- Run once inside Azure Portal Query Editor or SSMS against your Free Tier DB.
--
-- Remember: Disconnect SSMS / Azure Data Studio after running this script so
-- Azure SQL Serverless can auto-pause after 15 minutes and preserve your
-- 100,000 free monthly vCore-seconds!
-- ============================================================================

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Users (
        UserId           NVARCHAR(128) NOT NULL,
        IdentityProvider NVARCHAR(32)  NOT NULL CONSTRAINT DF_Users_Provider DEFAULT (N'github'),
        DisplayName      NVARCHAR(100) NOT NULL,
        TotalXp          INT           NOT NULL CONSTRAINT DF_Users_TotalXp DEFAULT (0),
        CreatedAtUtc     DATETIME2(0)  NOT NULL CONSTRAINT DF_Users_Created DEFAULT (SYSUTCDATETIME()),
        LastSeenUtc      DATETIME2(0)  NOT NULL CONSTRAINT DF_Users_LastSeen DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT PK_Users PRIMARY KEY CLUSTERED (UserId)
    );
END;
GO

IF OBJECT_ID(N'dbo.UserSolvedProblems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.UserSolvedProblems (
        UserId       NVARCHAR(128) NOT NULL,
        ProblemId    NVARCHAR(80)  NOT NULL,
        SolvedAtUtc  DATETIME2(0)  NOT NULL CONSTRAINT DF_UserSolved_SolvedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT PK_UserSolvedProblems PRIMARY KEY CLUSTERED (UserId, ProblemId),
        CONSTRAINT FK_UserSolved_Users FOREIGN KEY (UserId)
            REFERENCES dbo.Users (UserId) ON DELETE CASCADE
    );
END;
GO

IF OBJECT_ID(N'dbo.UserDrafts', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.UserDrafts (
        UserId       NVARCHAR(128) NOT NULL,
        ProblemId    NVARCHAR(80)  NOT NULL,
        Language     NVARCHAR(20)  NOT NULL,
        CodeDraft    NVARCHAR(MAX) NOT NULL,
        UpdatedAtUtc DATETIME2(0)  NOT NULL CONSTRAINT DF_UserDrafts_UpdatedAt DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT PK_UserDrafts PRIMARY KEY CLUSTERED (UserId, ProblemId, Language),
        CONSTRAINT CK_UserDrafts_Language CHECK (Language IN (N'python', N'javascript', N'csharp', N'java', N'sql')),
        CONSTRAINT FK_UserDrafts_Users FOREIGN KEY (UserId)
            REFERENCES dbo.Users (UserId) ON DELETE CASCADE
    );
END;
GO

-- Quick verification query
SELECT
    t.name AS TableName,
    SUM(p.rows) AS RowCount
FROM sys.tables t
JOIN sys.partitions p ON t.object_id = p.object_id AND p.index_id IN (0, 1)
WHERE t.name IN (N'Users', N'UserSolvedProblems', N'UserDrafts')
GROUP BY t.name
ORDER BY t.name;
GO
