// ui/src/types/index.ts

export interface Player {
    PlayerID: number;
    Name: string;
    Position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
    ClubID: number;
    Value: number;
    TotalGoals?: number; // Added from UDF
    AveragePoints?: number | null; // Added from UDF 
}

export interface PlayerPerformanceView {
    PlayerName: string;
    ClubName: string;
    MatchDate: string; // may need formatting
    Goals: number;
    Assists: number;
    YellowCards: number;
    RedCards: number;
    PointsEarned: number;
}

// Type for FANTASY_TRANSACTION table data
export interface FantasyTransaction {
    TransactionID: number;
    TeamID: number;
    PlayerID: number | null; // Nullable based on schema
    GameWeekID: number;
    Amount: number;
    TransactionType: 'Purchase' | 'Performance';
    TransactionDate: string; // Comes as string
}

// Type for TransactionLog table data
export interface TransactionLogRow {
    LogID: number;
    TeamID: number;
    PlayerID: number | null;
    GameWeekID: number;
    Amount: number;
    TransactionType: string;
    TransactionDate: string;
    LoggedAt: string;
}

export interface TopTeamsViewRow {
    SeasonName: string;
    TeamName: string;
    TotalPoints: number;
    TeamRank: number;
}

export interface BudgetManagementViewRow {
    TeamName: string;
    TotalBudget: number; // Comes as FLOAT
    TotalSpent: number; // Comes as FLOAT
    RemainingBudget: number; // Comes as FLOAT
    MostExpensivePlayer: string | null; // Can be null if no purchases
}

export interface GameweekPerformance {
    PlayerID: number;
    PlayerName: string;
    ClubName: string;
    GameWeekID: number;
    Goals: number;
    Assists: number;
    YellowCards: number;
    RedCards: number;
    PointsEarned: number;
}

export interface PlayerComparisonStat {
    PlayerID: number;
    PlayerName: string;
    ClubName: string;
    Position: string;
    TotalMatches: number;
    TotalGoals: number;
    TotalAssists: number;
    TotalYellowCards: number;
    TotalRedCards: number;
    TotalPoints: number;
    AvgPointsPerMatch: number | null;
}
