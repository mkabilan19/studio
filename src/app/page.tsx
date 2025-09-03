import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Overview } from '@/components/dashboard/overview';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { SpendingChart } from '@/components/dashboard/spending-chart';
import { BudgetGoals } from '@/components/dashboard/budget-goals';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-4 p-4 sm:p-6 lg:p-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Dashboard
        </h1>
        <Overview />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle className="font-headline">Spending Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <SpendingChart />
            </CardContent>
          </Card>
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="font-headline">Budget Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <BudgetGoals />
            </CardContent>
          </Card>
        </div>
        <RecentTransactions />
      </div>
    </DashboardLayout>
  );
}
