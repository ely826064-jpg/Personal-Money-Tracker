import { Trash2, Calendar, Tag } from 'lucide-react';
import { Expense } from '../types';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const sortedExpenses = [...expenses].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (expenses.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-pink-500/30 shadow-lg shadow-pink-500/20">
        <h3 className="text-xl font-bold text-white mb-6">Ultime Spese</h3>
        <div className="text-center text-gray-400 py-12">
          Nessuna spesa registrata. Clicca sul pulsante + per aggiungerne una!
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-pink-500/30 shadow-lg shadow-pink-500/20">
      <h3 className="text-xl font-bold text-white mb-6">Ultime Spese</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {sortedExpenses.map((expense) => (
          <div
            key={expense.id}
            className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 hover:border-pink-500/30 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-4 h-4 text-pink-400" />
                  <span className="text-pink-400 font-medium text-sm">{expense.category}</span>
                </div>
                {expense.description && (
                  <p className="text-gray-300 mb-2">{expense.description}</p>
                )}
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(expense.date).toLocaleDateString('it-IT')}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-white">€{expense.amount.toFixed(2)}</span>
                <button
                  onClick={() => onDelete(expense.id)}
                  className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
