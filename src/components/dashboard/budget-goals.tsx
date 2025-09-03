import { budgets } from '@/lib/data';
import { Progress } from '@/components/ui/progress';

export function BudgetGoals() {
  return (
    <div className="space-y-6">
      {budgets.map((budget) => {
        const progress = (budget.spent / budget.amount) * 100;
        const isOverBudget = progress > 100;
        const displayProgress = isOverBudget ? 100 : progress;

        return (
          <div key={budget.id}>
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center gap-2">
                <budget.category.icon className="h-4 w-4" />
                <span className="text-sm font-medium">{budget.category.name}</span>
              </div>
              <span className={`text-sm font-medium ${isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}>
                ${budget.spent.toFixed(2)} / ${budget.amount.toFixed(2)}
              </span>
            </div>
            <Progress value={displayProgress} className="h-2" indicatorClassName={isOverBudget ? 'bg-destructive' : ''} />
            {isOverBudget && (
                 <p className="text-xs text-destructive mt-1">
                    You've overspent by ${(budget.spent - budget.amount).toFixed(2)}
                </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
