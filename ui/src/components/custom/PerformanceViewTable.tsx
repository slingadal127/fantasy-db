// ui/src/components/custom/PerformanceViewTable.tsx
import { useState, useEffect } from "react";
import { PlayerPerformanceView } from "@/types";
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// Import desired icons
import {
  User,
  Building,
  CalendarDays,
  Goal,
  HandHelping,
  RectangleVertical,
  Star,
} from "lucide-react";

const API_URL = "http://localhost:3010/api";

export function PerformanceViewTable() {
  const [performances, setPerformances] = useState<PlayerPerformanceView[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerformances = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/views/player-performance`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data: PlayerPerformanceView[] = await response.json();
        setPerformances(data);
      } catch (e) {
        if (e instanceof Error)
          setError(`Failed to fetch performance view data: ${e.message}`);
        else setError("An unknown error occurred");
        console.error("Fetch error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPerformances();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (e) {
      return dateString;
    }
  };

  // Helper component for table headers with icons
  const TableHeaderIcon = ({
    icon: Icon,
    children,
    className,
  }: {
    icon: React.ElementType;
    children: React.ReactNode;
    className?: string;
  }) => (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Icon className="h-4 w-4" />
      <span>{children}</span>
    </div>
  );

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Player Performance Log (View)</CardTitle>
        <CardDescription>
          Individual performance records from matches.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="text-center p-4 text-muted-foreground">
            Loading performance data...
          </div>
        )}
        {error && (
          <div className="text-center p-4 text-destructive">{error}</div>
        )}
        {!isLoading && !error && (
          <Table>
            <TableCaption>
              Performance details from ViewPlayerPerformance.
            </TableCaption>
            <TableHeader>
              <TableRow>
                {/* Add icons to headers */}
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon icon={User}>Player</TableHeaderIcon>
                </TableHead>
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon icon={Building}>Club</TableHeaderIcon>
                </TableHead>
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon icon={CalendarDays}>
                    Match Date
                  </TableHeaderIcon>
                </TableHead>
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon icon={Goal}>Goals</TableHeaderIcon>
                </TableHead>
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon icon={HandHelping}>Assists</TableHeaderIcon>
                </TableHead>
                {/* Specific styling for YC/RC icons */}
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon
                    icon={RectangleVertical}
                    className="text-yellow-400"
                  >
                    YC
                  </TableHeaderIcon>
                </TableHead>
                <TableHead className="text-muted-foreground">
                  <TableHeaderIcon
                    icon={RectangleVertical}
                    className="text-red-500"
                  >
                    RC
                  </TableHeaderIcon>
                </TableHead>
                <TableHead className="text-right text-muted-foreground">
                  <TableHeaderIcon icon={Star}>Points</TableHeaderIcon>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {performances.map((perf, index) => (
                <TableRow
                  key={`${perf.PlayerName}-${perf.MatchDate}-${index}`}
                  className="hover:bg-zinc-800/50"
                >
                  <TableCell className="font-medium">
                    {perf.PlayerName}
                  </TableCell>
                  <TableCell className="text-zinc-400">
                    {perf.ClubName}
                  </TableCell>
                  <TableCell>{formatDate(perf.MatchDate)}</TableCell>
                  <TableCell>{perf.Goals}</TableCell>
                  <TableCell>{perf.Assists}</TableCell>
                  <TableCell>{perf.YellowCards}</TableCell>
                  <TableCell>{perf.RedCards}</TableCell>
                  <TableCell className="font-semibold">
                    {perf.PointsEarned}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
