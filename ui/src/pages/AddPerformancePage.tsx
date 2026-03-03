// ui/src/pages/AddPerformancePage.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const API_URL = "http://localhost:3010/api";

// Define initial state structure
const initialFormState = {
  playerId: "",
  matchId: "",
  goals: "0",
  assists: "0",
  yellowCards: "0",
  redCards: "0",
  pointsEarned: "0",
};

export function AddPerformancePage() {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default HTML form submission
    setIsSubmitting(true);

    // Basic validation (more robust validation recommended for real apps)
    if (!formData.playerId || !formData.matchId) {
      toast.error("Player ID and Match ID are required.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/performance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Convert relevant fields to numbers before sending
        body: JSON.stringify({
          playerId: parseInt(formData.playerId, 10),
          matchId: parseInt(formData.matchId, 10),
          goals: parseInt(formData.goals, 10) || 0,
          assists: parseInt(formData.assists, 10) || 0,
          yellowCards: parseInt(formData.yellowCards, 10) || 0,
          redCards: parseInt(formData.redCards, 10) || 0,
          pointsEarned: parseInt(formData.pointsEarned, 10) || 0,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        // Use message from API response if available
        throw new Error(
          result.message || `HTTP error! status: ${response.status}`
        );
      }

      toast.success(result.message || "Performance record added successfully!");
      setFormData(initialFormState); // Reset form on success
    } catch (err) {
      console.error("Submit error:", err);
      toast.error(
        err instanceof Error ? err.message : "Failed to add performance record."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      {" "}
      {/* Center card */}
      <CardHeader>
        <CardTitle>Add New Player Performance</CardTitle>
        <CardDescription>
          Enter the details for a player's performance in a specific match.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input fields */}
          <div className="space-y-2">
            <Label htmlFor="playerId">Player ID</Label>
            <Input
              id="playerId"
              name="playerId"
              type="number"
              placeholder="e.g., 1"
              value={formData.playerId}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="matchId">Match ID</Label>
            <Input
              id="matchId"
              name="matchId"
              type="number"
              placeholder="e.g., 1"
              value={formData.matchId}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="goals">Goals</Label>
            <Input
              id="goals"
              name="goals"
              type="number"
              min="0"
              value={formData.goals}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="assists">Assists</Label>
            <Input
              id="assists"
              name="assists"
              type="number"
              min="0"
              value={formData.assists}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="yellowCards">Yellow Cards</Label>
            <Input
              id="yellowCards"
              name="yellowCards"
              type="number"
              min="0"
              max="2"
              value={formData.yellowCards}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="redCards">Red Cards</Label>
            <Input
              id="redCards"
              name="redCards"
              type="number"
              min="0"
              max="1"
              value={formData.redCards}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            {" "}
            {/* Span across columns */}
            <Label htmlFor="pointsEarned">Points Earned</Label>
            <Input
              id="pointsEarned"
              name="pointsEarned"
              type="number"
              value={formData.pointsEarned}
              onChange={handleChange}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Add Performance"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
