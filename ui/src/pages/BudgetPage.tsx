import { BudgetTable } from "@/components/custom/BudgetTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function BudgetPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Management (View)</CardTitle>
        <CardDescription>Team budget usage overview.</CardDescription>
      </CardHeader>
      <CardContent>
        <BudgetTable />
      </CardContent>
    </Card>
  );
}
