// ui/src/components/custom/GameweekPerformanceTable.tsx
import { GameweekPerformance } from "@/types";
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
  User,
  Building,
  Goal,
  HandHelping,
  RectangleVertical,
  Star,
  Hash,
} from "lucide-react";

interface GameweekPerformanceTableProps {
  performances: GameweekPerformance[];
  gameweekId: number | string;
}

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

export function GameweekPerformanceTable({
  performances,
  gameweekId,
}: GameweekPerformanceTableProps) {
  if (!performances || performances.length === 0) {
    return (
      <p className="text-muted-foreground mt-4">
        No performance data found for Gameweek {gameweekId}.
      </p>
    );
  }

  return (
    <Table className="mt-4">
      <TableCaption>
        Performance details for Gameweek {gameweekId}.
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Hash}>Player ID</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={User}>Player</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Building}>Club</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Goal}>Goals</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={HandHelping}>Assists</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon
              icon={RectangleVertical}
              className="text-yellow-400"
            >
              YC
            </TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={RectangleVertical} className="text-red-500">
              RC
            </TableHeaderIcon>
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={Star}>Points</TableHeaderIcon>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {performances.map((perf) => (
          <TableRow
            key={`${perf.PlayerID}-${perf.GameWeekID}`}
            className="hover:bg-zinc-800/50"
          >
            <TableCell className="font-medium text-xs text-muted-foreground">
              {perf.PlayerID}
            </TableCell>
            <TableCell className="font-medium">{perf.PlayerName}</TableCell>
            <TableCell className="text-zinc-400">{perf.ClubName}</TableCell>
            <TableCell>{perf.Goals}</TableCell>
            <TableCell>{perf.Assists}</TableCell>
            <TableCell>{perf.YellowCards}</TableCell>
            <TableCell>{perf.RedCards}</TableCell>
            <TableCell className="text-right font-semibold">
              {perf.PointsEarned}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
