// ui/src/pages/PlayersPage.tsx
import { PlayerTable } from "@/components/custom/PlayerTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"; // Import Card components

export function PlayersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Players</CardTitle>
        <CardDescription>List of all players in the database.</CardDescription>
      </CardHeader>
      <CardContent>
        <PlayerTable />
      </CardContent>
    </Card>
  );
}
