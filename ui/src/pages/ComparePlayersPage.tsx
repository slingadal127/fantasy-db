// ui/src/pages/ComparePlayersPage.tsx
import { useState } from "react";
import { PlayerComparisonStat } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// Import arrow icons
import { UsersRound, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils"; // Import cn utility

const API_URL = "http://localhost:3010/api";

export function ComparePlayersPage() {
  const [player1Id, setPlayer1Id] = useState("");
  const [player2Id, setPlayer2Id] = useState("");
  const [seasonId, setSeasonId] = useState("");
  const [comparisonData, setComparisonData] = useState<
    PlayerComparisonStat[] | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchComparison = async () => {
    const p1 = parseInt(player1Id, 10);
    const p2 = parseInt(player2Id, 10);
    const sId = parseInt(seasonId, 10);

    if (
      isNaN(p1) ||
      isNaN(p2) ||
      isNaN(sId) ||
      p1 <= 0 ||
      p2 <= 0 ||
      sId <= 0
    ) {
      toast.error("Please enter valid Player IDs and Season ID.");
      return;
    }
    if (p1 === p2) {
      toast.error("Please enter two different Player IDs.");
      return;
    }

    setIsLoading(true);
    setComparisonData(null);

    try {
      const url = `${API_URL}/players/compare?player1Id=${p1}&player2Id=${p2}&seasonId=${sId}`;
      const response = await fetch(url);
      if (!response.ok) {
        const errorResult = await response.json().catch(() => ({}));
        throw new Error(
          errorResult.message || `HTTP error! status: ${response.status}`
        );
      }
      const data: PlayerComparisonStat[] = await response.json();
      setComparisonData(data);
      if (data.length === 0) toast.info(`No comparison data found.`);
      else if (data.length < 2)
        toast.warning(`Comparison data found for only one player.`);
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error(
        err instanceof Error ? err.message : "Failed to fetch comparison data."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Determine which player is better based on AvgPointsPerMatch
  let player1Indicator: React.ReactNode = null;
  let player2Indicator: React.ReactNode = null;
  if (comparisonData && comparisonData.length === 2) {
    const p1Avg = comparisonData[0].AvgPointsPerMatch ?? -1; // Treat null as worse than 0
    const p2Avg = comparisonData[1].AvgPointsPerMatch ?? -1;

    if (p1Avg > p2Avg) {
      player1Indicator = <ArrowUp className="h-6 w-6 text-green-500" />;
      player2Indicator = <ArrowDown className="h-6 w-6 text-red-500" />;
    } else if (p2Avg > p1Avg) {
      player1Indicator = <ArrowDown className="h-6 w-6 text-red-500" />;
      player2Indicator = <ArrowUp className="h-6 w-6 text-green-500" />;
    }
    // If equal or both null, no indicator is shown
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compare Player Statistics</CardTitle>
        <CardDescription>
          Enter two Player IDs and a Season ID to compare their performance.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Input Form */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
          {/* Input fields remain the same */}
          <div className="flex-1 space-y-2">
            <Label htmlFor="player1Id">Player 1 ID</Label>
            <Input
              id="player1Id"
              type="number"
              placeholder="e.g., 1"
              value={player1Id}
              onChange={(e) => setPlayer1Id(e.target.value)}
              min="1"
            />
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="player2Id">Player 2 ID</Label>
            <Input
              id="player2Id"
              type="number"
              placeholder="e.g., 4"
              value={player2Id}
              onChange={(e) => setPlayer2Id(e.target.value)}
              min="1"
            />
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="seasonId">Season ID</Label>
            <Input
              id="seasonId"
              type="number"
              placeholder="e.g., 10"
              value={seasonId}
              onChange={(e) => setSeasonId(e.target.value)}
              min="1"
            />
          </div>
          <Button onClick={handleFetchComparison} disabled={isLoading}>
            <UsersRound className="mr-2 h-4 w-4" />{" "}
            {isLoading ? "Comparing..." : "Compare"}
          </Button>
        </div>

        {/* Results Table */}
        {isLoading && (
          <div className="text-center p-4 text-muted-foreground">
            Loading comparison...
          </div>
        )}
        {comparisonData && comparisonData.length > 0 && (
          <Table className="mt-4">
            <TableHeader>
              <TableRow>
                <TableHead>Stat</TableHead>
                {/* Updated headers to include indicators */}
                {comparisonData.map((p, index) => (
                  <TableHead key={p.PlayerID} className="text-center">
                    <div className="flex items-center justify-center space-x-2">
                      {index === 0 ? player1Indicator : player2Indicator}

                      <span>
                        {p.PlayerName} ({p.PlayerID})
                      </span>
                      {/* Show indicator based on index */}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Rows remain the same */}
              {(
                Object.keys(comparisonData[0]) as Array<
                  keyof PlayerComparisonStat
                >
              )
                .filter((key) => !["PlayerID", "PlayerName"].includes(key))
                .map((key) => (
                  <TableRow key={key} className="hover:bg-zinc-800/50">
                    <TableCell className="font-semibold text-muted-foreground">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </TableCell>
                    {comparisonData.map((p) => (
                      <TableCell
                        key={`${p.PlayerID}-${key}`}
                        className="text-center"
                      >
                        {key === "AvgPointsPerMatch"
                          ? p[key]?.toFixed(2) ?? "N/A"
                          : p[key]?.toString() ?? "N/A"}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
