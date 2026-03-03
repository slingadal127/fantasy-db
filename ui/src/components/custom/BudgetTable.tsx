// ui/src/components/custom/BudgetTable.tsx
import { useState, useEffect } from "react";
import { BudgetManagementViewRow } from "@/types";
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
  Banknote,
  Landmark,
  MinusCircle,
  PackageOpen,
  Users,
} from "lucide-react"; // Icons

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

// Helper to format currency
const formatCurrency = (amount: number | null) => {
  if (amount === null || amount === undefined) return "N/A";
  // Simple formatting, consider using Intl.NumberFormat for more robust formatting
  return `£${amount.toFixed(2)}`; // Assuming budget is in pounds
};

export function BudgetTable() {
  const [budgets, setBudgets] = useState<BudgetManagementViewRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/views/budget-management`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data: BudgetManagementViewRow[] = await response.json();
        setBudgets(data);
      } catch (e) {
        if (e instanceof Error)
          setError(`Failed to fetch budget data: ${e.message}`);
        else setError("An unknown error occurred");
        console.error("Fetch error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading)
    return (
      <div className="text-center p-4 text-muted-foreground">
        Loading budget data...
      </div>
    );
  if (error)
    return <div className="text-center p-4 text-destructive">{error}</div>;

  return (
    <Table>
      <TableCaption>Overview of team budget management.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={Users}>Team Name</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={Landmark}>Total Budget</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={MinusCircle}>Total Spent</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-right text-muted-foreground">
            <TableHeaderIcon icon={Banknote}>Remaining</TableHeaderIcon>
          </TableHead>
          <TableHead className="text-muted-foreground">
            <TableHeaderIcon icon={PackageOpen}>
              Most Expensive Player
            </TableHeaderIcon>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {budgets.map((budget) => (
          <TableRow key={budget.TeamName} className="hover:bg-zinc-800/50">
            <TableCell className="font-semibold">{budget.TeamName}</TableCell>
            <TableCell>{formatCurrency(budget.TotalBudget)}</TableCell>
            <TableCell
              className={`${budget.TotalSpent !== 0 ? "text-red-500" : ""}`}
            >
              {formatCurrency(budget.TotalSpent)}
            </TableCell>
            <TableCell className="font-bold">
              {formatCurrency(budget.RemainingBudget)}
            </TableCell>
            <TableCell>{budget.MostExpensivePlayer ?? "N/A"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
