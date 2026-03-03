// ui/src/components/custom/PlayerTable.tsx
import { useState, useEffect, useCallback } from "react";
import { Player } from "@/types";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Hash,
  User,
  Shield,
  Building,
  BadgeDollarSign,
  Edit,
  Goal,
  Gauge,
} from "lucide-react";

const API_URL = "http://localhost:3010/api";

export function PlayerTable() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [newValue, setNewValue] = useState<string>("");

  const fetchPlayers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/players`);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data: Player[] = await response.json();
      setPlayers(data);
    } catch (e) {
      if (e instanceof Error) setError(`Failed to fetch players: ${e.message}`);
      else setError("An unknown error occurred");
      console.error("Fetch error:", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlayers();
  }, [fetchPlayers]);

  const handleOpenDialog = (player: Player) => {
    setSelectedPlayer(player);
    setNewValue(player.Value.toString());
    setIsDialogOpen(true); // Set state to open the dialog
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedPlayer(null);
    }
    setIsDialogOpen(open);
  };

  const handleSaveChanges = async () => {
    if (!selectedPlayer || newValue === "" || isNaN(Number(newValue))) {
      toast.error("Invalid value provided.");
      return;
    }
    const numericValue = parseInt(newValue, 10);
    if (numericValue <= 0) {
      toast.error("Value must be positive.");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/players/${selectedPlayer.PlayerID}/value`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ value: numericValue }),
        }
      );
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.message || `HTTP error! status: ${response.status}`
        );

      toast.success(result.message || "Player value updated successfully!");
      handleDialogClose(false);
      fetchPlayers();
    } catch (err) {
      console.error("Update error:", err);
      toast.error(
        err instanceof Error ? err.message : "Failed to update player value."
      );
    }
  };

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

  if (isLoading && players.length === 0)
    return (
      <div className="text-center p-4 text-muted-foreground">
        Loading players...
      </div>
    );
  if (error)
    return <div className="text-center p-4 text-destructive">{error}</div>;

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px] text-muted-foreground">
              <TableHeaderIcon icon={Hash}>ID</TableHeaderIcon>
            </TableHead>
            <TableHead className="text-muted-foreground">
              <TableHeaderIcon icon={User}>Name</TableHeaderIcon>
            </TableHead>
            <TableHead className="text-muted-foreground">
              <TableHeaderIcon icon={Shield}>Position</TableHeaderIcon>
            </TableHead>
            <TableHead className="text-muted-foreground">
              <TableHeaderIcon icon={Building}>Club ID</TableHeaderIcon>
            </TableHead>
            <TableHead className="text-right text-muted-foreground">
              <TableHeaderIcon icon={BadgeDollarSign}>Value</TableHeaderIcon>
            </TableHead>
            <TableHead className="text-right text-muted-foreground">
              <TableHeaderIcon icon={Goal}>Total Goals* (Fn)</TableHeaderIcon>
            </TableHead>
            <TableHead className="text-right text-muted-foreground">
              <TableHeaderIcon icon={Gauge}>Avg Points* (Fn)</TableHeaderIcon>
            </TableHead>

            <TableHead className="text-center text-muted-foreground">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player) => (
            <TableRow key={player.PlayerID} className="hover:bg-zinc-800/50">
              <TableCell className="font-medium text-xs text-muted-foreground">
                {player.PlayerID}
              </TableCell>
              <TableCell>{player.Name}</TableCell>
              <TableCell>{player.Position}</TableCell>
              <TableCell>
                <Badge variant="secondary">{player.ClubID}</Badge>
              </TableCell>
              <TableCell className="font-semibold">{player.Value}</TableCell>
              <TableCell>{player.TotalGoals ?? "N/A"}</TableCell>
              <TableCell>{player.AveragePoints?.toFixed(2) ?? "N/A"}</TableCell>

              <TableCell className="text-center">
                {/* Remove DialogTrigger wrapper, just use Button onClick */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleOpenDialog(player)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Single Dialog component remains controlled by state */}
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-[425px]">
          {selectedPlayer ? (
            <>
              <DialogHeader>
                <DialogTitle>Edit Player Value</DialogTitle>
                <DialogDescription>
                  Update the value for {selectedPlayer.Name}. Click save when
                  you're done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                {/* Form Inputs */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Player
                  </Label>
                  <Input
                    id="name"
                    value={selectedPlayer.Name}
                    readOnly
                    className="col-span-3 bg-muted"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="currentValue" className="text-right">
                    Current Value
                  </Label>
                  <Input
                    id="currentValue"
                    value={selectedPlayer.Value}
                    readOnly
                    className="col-span-3 bg-muted"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="newValue" className="text-right">
                    New Value
                  </Label>
                  <Input
                    id="newValue"
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="col-span-3"
                    min="1"
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={handleSaveChanges}>Save changes</Button>
              </DialogFooter>
            </>
          ) : (
            <div className="p-4 text-center">Loading player data...</div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
