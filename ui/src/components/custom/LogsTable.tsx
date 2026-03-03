// ui/src/components/custom/LogsTable.tsx
import { useState, useEffect } from "react";
import { TransactionLogRow } from "@/types";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
// Icons
import {
  ArrowRightLeft,
  Calendar,
  Clock,
  Hash,
  ListFilter,
  Sigma,
  UserCircle,
  Users,
} from "lucide-react";

const API_URL = "http://localhost:3010/api";

// Helper component for table headers with icons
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

// Helper to format date/time string
const formatDateTime = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleString();
  } catch (e) {
    // Use locale string for date+time
    return dateString;
  }
};

export function LogsTable() {
  const [logs, setLogs] = useState<TransactionLogRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogs = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/transaction-log`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data: TransactionLogRow[] = await response.json();
        setLogs(data);
      } catch (e) {
        if (e instanceof Error)
          setError(`Failed to fetch transaction log: ${e.message}`);
        else setError("An unknown error occurred");
        console.error("Fetch error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (isLoading)
    return (
      <div className="text-center p-4 text-muted-foreground">
        Loading logs...
      </div>
    );
  if (error)
    return <div className="text-center p-4 text-destructive">{error}</div>;

  return (
    <Table>
      <TableCaption>Recent transaction log entries (Top 50).</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Hash}>Log ID</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Users}>Team ID</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={UserCircle}>Player ID</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={ListFilter}>GW ID</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={ArrowRightLeft}>Type</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Sigma}>Amount</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Calendar}>Txn Date</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Clock}>Logged At</TableHeaderIcon>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {logs.map((log) => (
          <TableRow key={log.LogID} className="hover:bg-zinc-800/50">
            <TableCell className="font-medium text-xs text-muted-foreground">
              {log.LogID}
            </TableCell>
            <TableCell>{log.TeamID}</TableCell>
            <TableCell>{log.PlayerID ?? "N/A"}</TableCell>
            <TableCell>{log.GameWeekID}</TableCell>
            <TableCell>
              <Badge
                variant={
                  log.TransactionType === "Performance"
                    ? "default"
                    : "secondary"
                }
              >
                {log.TransactionType}
              </Badge>
            </TableCell>
            {/* Display amount with 2 decimal places */}
            <TableCell className="font-semibold">
              {log.Amount.toFixed(2)}
            </TableCell>
            <TableCell>{formatDateTime(log.TransactionDate)}</TableCell>
            <TableCell>{formatDateTime(log.LoggedAt)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
