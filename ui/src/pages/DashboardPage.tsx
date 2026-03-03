// ui/src/pages/DashboardPage.tsx
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Users,
  BarChart3,
  ClipboardPlus,
  BookOpen,
  History,
  Trophy,
  Wallet,
  CalendarSearch,
  UsersRound,
  LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Define quick link cards with specific icon colors
const quickLinkCards = [
  // Using Tailwind text color classes for icons
  {
    title: "Players",
    description: "Browse, edit, and manage player data.",
    href: "/players",
    icon: Users,
    gradient: "from-green-900/30 to-zinc-900",
    iconColor: "text-green-400",
  },
  {
    title: "Add Performance",
    description: "Log performance & trigger updates.",
    href: "/add-performance",
    icon: ClipboardPlus,
    gradient: "from-orange-800/30 to-zinc-900",
    iconColor: "text-orange-400",
  }, // Adjusted orange gradient slightly
  {
    title: "Transaction Log",
    description: "View the immutable audit log.",
    href: "/logs",
    icon: BookOpen,
    gradient: "from-blue-900/30 to-zinc-900",
    iconColor: "text-blue-400",
  },
  {
    title: "Compare Players",
    description: "Analyze player stats side-by-side.",
    href: "/compare-players",
    icon: UsersRound,
    gradient: "from-purple-900/30 to-zinc-900",
    iconColor: "text-purple-400",
  },
  {
    title: "Performance View",
    description: "See all match performance records.",
    href: "/performance",
    icon: BarChart3,
    gradient: "from-sky-900/30 to-zinc-900",
    iconColor: "text-sky-400",
  },
  {
    title: "Top Teams",
    description: "View team rankings by season.",
    href: "/top-teams",
    icon: Trophy,
    gradient: "from-yellow-800/30 to-zinc-900",
    iconColor: "text-yellow-400",
  }, // Adjusted yellow gradient slightly
];

export function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section - Enhanced */}
      <div className="pt-4 pb-4 pl-2  shadow-lg">
        <p className="text-2xl font-bold  text-white tracking-tight">
          Fantasy Football Dashboard
        </p>
        <p className="text-lg text-muted-foreground">
          Your central hub for managing and analyzing fantasy football database
          operations.
        </p>
      </div>

      {/* Quick Link Cards Grid - Refined */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {quickLinkCards.map((card) => (
          <Link key={card.href} to={card.href} className="group block">
            <Card
              className={cn(
                "flex flex-col h-full",
                "border-zinc-800 bg-gradient-to-br", // Slightly darker base border
                card.gradient,
                "transition-all duration-300 ease-in-out",
                "hover:scale-[1.02] hover:shadow-xl hover:border-zinc-700" // Subtle border brighten on hover
              )}
            >
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
                {/* Icon styling - Use specific color, subtle bg change on hover */}
                <div
                  className={cn(
                    "p-2 rounded-lg", // Slightly larger padding/rounding
                    "bg-zinc-800/50 group-hover:bg-zinc-700/60", // Darker icon bg, slightly lighter on hover
                    "transition-colors duration-300"
                  )}
                >
                  {/* Apply the card-specific icon color */}
                  <card.icon className={cn("h-6 w-6", card.iconColor)} />
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-1">
                {/* Make title slightly bolder, maybe inherit color */}
                <CardTitle className="text-xl font-semibold tracking-tight group-hover:text-foreground transition-colors duration-300">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-sm text-zinc-400">
                  {card.description}
                </CardDescription>
              </CardContent>
              {/* No Footer/Button needed */}
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
