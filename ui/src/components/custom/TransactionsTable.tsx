// ui/src/components/custom/TransactionsTable.tsx
import { useState, useEffect } from "react";
import { FantasyTransaction } from "@/types";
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
  Hash,
  HelpCircle,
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

// Helper to format date string
const formatDate = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleDateString();
  } catch (e) {
    return dateString;
  }
};

export function TransactionsTable() {
  const [transactions, setTransactions] = useState<FantasyTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/transactions`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data: FantasyTransaction[] = await response.json();
        setTransactions(data);
      } catch (e) {
        if (e instanceof Error)
          setError(`Failed to fetch transactions: ${e.message}`);
        else setError("An unknown error occurred");
        console.error("Fetch error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  if (isLoading)
    return (
      <div className="text-center p-4 text-muted-foreground">
        Loading transactions...
      </div>
    );
  if (error)
    return <div className="text-center p-4 text-destructive">{error}</div>;

  return (
    <Table>
      <TableCaption>Recent fantasy transactions (Top 50).</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Hash}>Txn ID</TableHeaderIcon>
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
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={Sigma}>Amount</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={Calendar}>Date</TableHeaderIcon>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((txn) => (
          <TableRow key={txn.TransactionID} className="hover:bg-zinc-800/50">
            <TableCell className="font-medium text-xs text-muted-foreground">
              {txn.TransactionID}
            </TableCell>
            <TableCell>{txn.TeamID}</TableCell>
            <TableCell>{txn.PlayerID ?? "N/A"}</TableCell>{" "}
            {/* Handle null PlayerID */}
            <TableCell>{txn.GameWeekID}</TableCell>
            <TableCell>
              <Badge
                variant={
                  txn.TransactionType === "Performance"
                    ? "default"
                    : "secondary"
                }
              >
                {txn.TransactionType}
              </Badge>
            </TableCell>
            {/* Display amount with 2 decimal places */}
            <TableCell className="font-semibold">
              {txn.Amount.toFixed(2)}
            </TableCell>
            <TableCell>{formatDate(txn.TransactionDate)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
