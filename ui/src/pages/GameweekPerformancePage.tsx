// ui/src/pages/GameweekPerformancePage.tsx
import { useState } from "react";
import { GameweekPerformance } from "@/types";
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
import { GameweekPerformanceTable } from "@/components/custom/GameweekPerformanceTable";
import { Search } from "lucide-react";

const API_URL = "http://localhost:3010/api";

export function GameweekPerformancePage() {
  const [gameweekIdInput, setGameweekIdInput] = useState<string>("");
  const [fetchedData, setFetchedData] = useState<GameweekPerformance[] | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [searchedGameweek, setSearchedGameweek] = useState<string>("");

  const handleFetchPerformance = async () => {
    const gwId = parseInt(gameweekIdInput, 10);
    if (isNaN(gwId) || gwId <= 0) {
      toast.error("Please enter a valid Gameweek ID.");
      return;
    }

    setIsLoading(true);
    setFetchedData(null); // Clear previous results
    setSearchedGameweek(gameweekIdInput); // Store which GW was searched

    try {
      const response = await fetch(`${API_URL}/gameweeks/${gwId}/performance`);
      if (!response.ok) {
        const errorResult = await response.json().catch(() => ({})); // Try to parse error
        throw new Error(
          errorResult.message || `HTTP error! status: ${response.status}`
        );
      }
      const data: GameweekPerformance[] = await response.json();
      setFetchedData(data);
      if (data.length === 0) {
        toast.info(`No performance data found for Gameweek ${gwId}.`);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error(
        err instanceof Error ? err.message : "Failed to fetch performance data."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fetch Gameweek Performance</CardTitle>
        <CardDescription>
          Enter a Gameweek ID to fetch performance data using the
          GetPlayerPerformance Stored Procedure.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex w-full max-w-sm items-center space-x-2 mb-6">
          <Input
            type="number"
            placeholder="Gameweek ID"
            value={gameweekIdInput}
            onChange={(e) => setGameweekIdInput(e.target.value)}
            min="1"
          />
          <Button onClick={handleFetchPerformance} disabled={isLoading}>
            <Search className="mr-2 h-4 w-4" />{" "}
            {isLoading ? "Fetching..." : "Fetch"}
          </Button>
        </div>

        {/* Display results */}
        {isLoading && (
          <div className="text-center p-4 text-muted-foreground">
            Loading...
          </div>
        )}
        {fetchedData && (
          <GameweekPerformanceTable
            performances={fetchedData}
            gameweekId={searchedGameweek}
          />
        )}
      </CardContent>
    </Card>
  );
}
