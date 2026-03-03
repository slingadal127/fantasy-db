// ui/src/pages/LogsPage.tsx
import { LogsTable } from "@/components/custom/LogsTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function LogsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Log</CardTitle>
        <CardDescription>
          Audit log of all fantasy transactions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LogsTable />
      </CardContent>
    </Card>
  );
}
