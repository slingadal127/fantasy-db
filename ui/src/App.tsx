// ui/src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/custom/Layout";
import { PlayersPage } from "@/pages/PlayersPage";
import { PerformancePage } from "@/pages/PerformancePage";
import { AddPerformancePage } from "./pages/AddPerformancePage";
import { TransactionsPage } from "./pages/TransactionsPage";
import { LogsPage } from "./pages/LogsPage";
import { BudgetPage } from "./pages/BudgetPage";
import { TopTeamsPage } from "./pages/TopTeamsPage";
import { GameweekPerformancePage } from "./pages/GameweekPerformancePage";
import { ComparePlayersPage } from "./pages/ComparePlayersPage";
import { DashboardPage } from "./pages/DashboardPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Use the Layout component for all main routes */}
        <Route path="/" element={<Layout />}>
          {/* Define child routes rendered within Layout's Outlet */}
          <Route index element={<DashboardPage />} />
          <Route path="players" element={<PlayersPage />} />
          <Route path="performance" element={<PerformancePage />} />
          <Route path="add-performance" element={<AddPerformancePage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="top-teams" element={<TopTeamsPage />} />
          <Route path="budget" element={<BudgetPage />} />
          <Route
            path="gameweek-performance"
            element={<GameweekPerformancePage />}
          />{" "}
          <Route path="compare-players" element={<ComparePlayersPage />} />
          <Route
            index
            element={
              <div className="text-xl">
                Welcome to the Dashboard! (Content TBD)
              </div>
            }
          />
          {/* Add placeholders for other routes */}
          <Route
            path="transactions"
            element={
              <div className="text-xl">Transactions Page (Content TBD)</div>
            }
          />
          <Route
            path="logs"
            element={
              <div className="text-xl">Transaction Log Page (Content TBD)</div>
            }
          />
          {/* Add other routes here */}
          <Route path="*" element={<div>404 Not Found</div>} />{" "}
          {/* Catch-all route */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
