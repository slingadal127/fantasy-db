import { TransactionsTable } from "@/components/custom/TransactionsTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function TransactionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fantasy Transactions</CardTitle>
        <CardDescription>
          Recent transaction history (Purchases/Performance).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TransactionsTable />
      </CardContent>
    </Card>
  );
}
