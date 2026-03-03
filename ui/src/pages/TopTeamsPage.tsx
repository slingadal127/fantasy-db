import { TopTeamsTable } from "@/components/custom/TopTeamsTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function TopTeamsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Teams Ranking (View)</CardTitle>
        <CardDescription>
          Team rankings by total points for each season.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TopTeamsTable />
      </CardContent>
    </Card>
  );
}
