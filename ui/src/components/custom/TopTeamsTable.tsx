// ui/src/components/custom/TopTeamsTable.tsx
import { useState, useEffect } from "react";
import { TopTeamsViewRow } from "@/types";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CalendarRange,
  Hash,
  ShieldCheck,
  Star,
  Users,
  Medal,
} from "lucide-react"; // Import Medal icon
import { cn } from "@/lib/utils"; // Import cn for conditional classes

const API_URL = "http://localhost:3010/api";

const TableHeaderIcon = ({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) => (
  <div className="flex items-center space-x-2">
    <Icon className="h-4 w-4" />
    <span>{children}</span>
  </div>
);

export function TopTeamsTable() {
  const [teams, setTeams] = useState<TopTeamsViewRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/views/top-teams`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data: TopTeamsViewRow[] = await response.json();
        setTeams(data);
      } catch (e) {
        if (e instanceof Error)
          setError(`Failed to fetch top teams: ${e.message}`);
        else setError("An unknown error occurred");
        console.error("Fetch error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Function to get medal color based on rank
  const getMedalColor = (rank: number): string => {
    console.log(rank);
    if (rank == 1) {
      return "text-yellow-400";
    }
    if (rank == 2) {
      return "text-slate-400";
    }
    if (rank == 3) {
      return "text-orange-600";
    }

    return "text-transparent"; // No color for others
  };

  if (isLoading)
    return (
      <div className="text-center p-4 text-muted-foreground">
        Loading top teams...
      </div>
    );
  if (error)
    return <div className="text-center p-4 text-destructive">{error}</div>;

  return (
    <Table>
      <TableCaption>Team rankings per season based on points.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={CalendarRange}>Season</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Hash}>Rank</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Users}>Team Name</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={Star}>Total Points</TableHeaderIcon>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {teams.map((team, index) => (
          <TableRow
            key={`${team.SeasonName}-${team.TeamName}-${index}`}
            className="hover:bg-zinc-800/50"
          >
            <TableCell>{team.SeasonName}</TableCell>
            {/* Updated Rank Cell */}
            <TableCell className="font-medium text-center w-[00px]">
              <div className="flex items-center justify-center space-x-2">
                {/* Conditionally render Medal icon for top 3 */}
                <Medal
                  className={cn("h-4 w-4", getMedalColor(team.TeamRank))}
                />
                <span>{team.TeamRank}</span>
              </div>
            </TableCell>
            <TableCell className="font-semibold">{team.TeamName}</TableCell>
            <TableCell className="font-bold">{team.TotalPoints}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
