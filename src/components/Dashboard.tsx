import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface DashboardProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export default function Dashboard({ totalIncome, totalExpenses, balance }: DashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm font-medium">Entrate</span>
          <TrendingUp className="w-5 h-5 text-cyan-400" />
        </div>
        <p className="text-3xl font-bold text-cyan-400">€{totalIncome.toFixed(2)}</p>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-red-500/30 shadow-lg shadow-red-500/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm font-medium">Uscite</span>
          <TrendingDown className="w-5 h-5 text-red-400" />
        </div>
        <p className="text-3xl font-bold text-red-400">€{totalExpenses.toFixed(2)}</p>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-green-500/30 shadow-lg shadow-green-500/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm font-medium">Saldo</span>
          <DollarSign className="w-5 h-5 text-green-400" />
        </div>
        <p className={`text-3xl font-bold ${balance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          €{balance.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
