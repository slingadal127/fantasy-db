// ui/src/components/custom/Sidebar.tsx
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  BookOpen,
  History,
  ClipboardPlus,
  Trophy,
  Wallet,
  CalendarSearch,
  UsersRound,
} from "lucide-react";

// Define navigation structure with categories
const navigation = [
  {
    title: "HOME",
    items: [{ href: "/", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "VIEWS",
    items: [
      { href: "/performance", label: "Performance View", icon: BarChart3 },
      { href: "/top-teams", label: "Top Teams View", icon: Trophy },
      { href: "/budget", label: "Budget View", icon: Wallet },
    ],
  },
  {
    title: "PROCEDURES",
    items: [
      { href: "/players", label: "Update Players", icon: Users },
      {
        href: "/gameweek-performance",
        label: "Player Performance",
        icon: CalendarSearch,
      },
      { href: "/compare-players", label: "Compare Players", icon: UsersRound },
    ],
  },
  {
    title: "ACTIONS & LOGS",
    items: [
      {
        href: "/add-performance",
        label: "Add Performance",
        icon: ClipboardPlus,
      },
      { href: "/transactions", label: "Transactions", icon: History },
      { href: "/logs", label: "Transaction Log", icon: BookOpen },
    ],
  },
  // Add categories for FUNCTIONS etc. later
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-zinc-900/50 border-r border-zinc-700/50 p-6 flex flex-col h-full">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-8 text-white tracking-tight">
        {" "}
        {/* Kept primary color for title */}
        Fantasy Database
      </h2>
      {/* Navigation - Iterate through categories */}
      <nav className="flex flex-col space-y-1 flex-grow">
        {navigation.map((category) => (
          <div key={category.title} className="mb-2 last:mb-0">
            {" "}
            {/* Add space below category */}
            {/* Category Header */}
            <h3 className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1 mt-3 first:mt-0">
              {category.title}
            </h3>
            {/* Items within category */}
            {category.items.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-150 ease-in-out",
                    "border-l-4 border-transparent", // Active border placeholder
                    isActive
                      ? "bg-primary/10 border-primary text-primary font-semibold" // Active style
                      : "text-zinc-400 hover:bg-zinc-800/60 hover:text-primary" // Inactive style
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="mt-auto">
        {" "}
        {/* Footer area */}
        {/* Optional: Add footer links or info */}
      </div>
    </aside>
  );
}
