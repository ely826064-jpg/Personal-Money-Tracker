import { useMemo } from 'react';
import { Expense } from '../types';

interface PieChartProps {
  expenses: Expense[];
}

const neonColors = [
  '#06b6d4',
  '#ec4899',
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#3b82f6',
  '#14b8a6',
  '#f97316',
];

export default function PieChart({ expenses }: PieChartProps) {
  const categoryData = useMemo(() => {
    const totals: Record<string, number> = {};
    let total = 0;

    expenses.forEach((expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
      total += expense.amount;
    });

    return Object.entries(totals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: (amount / total) * 100,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  if (categoryData.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-purple-500/30 shadow-lg shadow-purple-500/20">
        <h3 className="text-xl font-bold text-white mb-6">Spese per Categoria</h3>
        <div className="text-center text-gray-400 py-12">
          Nessuna spesa registrata
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-purple-500/30 shadow-lg shadow-purple-500/20">
      <h3 className="text-xl font-bold text-white mb-6">Spese per Categoria</h3>

      <div className="space-y-4">
        {categoryData.map((item, index) => (
          <div key={item.category}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 font-medium">{item.category}</span>
              <span className="text-white font-bold">€{item.amount.toFixed(2)}</span>
            </div>
            <div className="h-3 bg-gray-700/50 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: neonColors[index % neonColors.length],
                  boxShadow: `0 0 10px ${neonColors[index % neonColors.length]}40`,
                }}
              />
            </div>
            <div className="text-right mt-1">
              <span
                className="text-sm font-medium"
                style={{ color: neonColors[index % neonColors.length] }}
              >
                {item.percentage.toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
