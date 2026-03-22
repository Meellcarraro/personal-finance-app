import TopNav from "./TopNav";
import NetWorthHero from "./NetWorthHero";
import AccountSummary from "./AccountSummary";
import SpendingChart from "./SpendingChart";
import RecentTransactions from "./RecentTransactions";
import BudgetProgress from "./BudgetProgress";
import QuickActions from "./QuickActions";

export default function Dashboard() {
  // Staggered delays for section entrance
  const d = {
    hero: 0.05,
    accounts: 0.2,
    mid: 0.35,
    budget: 0.5,
    quick: 0.6,
  };

  return (
    <div className="min-h-screen font-outfit" style={{ background: "#FAF8F5" }}>
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        {/* Hero */}
        <NetWorthHero delay={d.hero} />

        {/* Account Summary Row */}
        <AccountSummary delay={d.accounts} />

        {/* Quick Actions */}
        <QuickActions delay={d.quick} />

        {/* Spending Chart + Transactions side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpendingChart delay={d.mid} />
          <RecentTransactions delay={d.mid + 0.05} />
        </div>

        {/* Budget Progress */}
        <BudgetProgress delay={d.budget} />
      </main>
    </div>
  );
}
