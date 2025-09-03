'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { transactions, categories } from '@/lib/data';

const spendingByCategory = transactions.reduce((acc, transaction) => {
  const { name } = transaction.category;
  if (!acc[name]) {
    acc[name] = 0;
  }
  acc[name] += transaction.amount;
  return acc;
}, {} as Record<string, number>);

const chartData = Object.entries(spendingByCategory).map(([category, amount]) => ({
  category,
  amount,
  fill: categories.find(c => c.name === category)?.color || 'hsl(var(--muted))'
}));

const chartConfig = categories.reduce((acc, category) => {
    acc[category.name] = {
        label: category.name,
        color: category.color,
        icon: category.icon,
    };
    return acc;
}, {} as ChartConfig);


export function SpendingChart() {
  const totalAmount = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.amount, 0);
  }, []);

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[400px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="amount"
          nameKey="category"
          innerRadius="60%"
          strokeWidth={5}
        >
         {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend
            content={<ChartLegendContent nameKey="category" />}
            className="-translate-y-[2rem] flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
        />
      </PieChart>
    </ChartContainer>
  );
}
