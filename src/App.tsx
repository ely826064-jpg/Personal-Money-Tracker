import { useState, useEffect, useMemo } from 'react';
import { Plus, Wallet } from 'lucide-react';
import Dashboard from './components/Dashboard';
import AddExpenseModal from './components/AddExpenseModal';
import SalarySettings from './components/SalarySettings';
import PieChart from './components/PieChart';
import ExpenseList from './components/ExpenseList';
import { loadData, saveData, addExpense, deleteExpense, updateSettings } from './utils/storage';
import { AppData } from './types';

function App() {
  const [data, setData] = useState<AppData>(() => loadData());
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.title = 'Gestore Spese Personali';
  }, []);

  const currentMonth = useMemo(() => {
    const now = new Date();
    return {
      month: now.getMonth(),
      year: now.getFullYear(),
    };
  }, []);

  const monthlyExpenses = useMemo(() => {
    return data.expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);
      return (
        expenseDate.getMonth() === currentMonth.month &&
        expenseDate.getFullYear() === currentMonth.year
      );
    });
  }, [data.expenses, currentMonth]);

  const totalExpenses = useMemo(() => {
    return monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [monthlyExpenses]);

  const balance = data.settings.monthlySalary - totalExpenses;

  const handleAddExpense = (expense: {
    amount: number;
    category: string;
    date: string;
    description: string;
  }) => {
    addExpense(expense);
    setData(loadData());
  };

  const handleDeleteExpense = (id: string) => {
    deleteExpense(id);
    setData(loadData());
  };

  const handleUpdateSalary = (salary: number) => {
    updateSettings({ monthlySalary: salary });
    setData(loadData());
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20 pointer-events-none" />

      <div className="relative">
        <header className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-lg border-b border-purple-500/20 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-purple-500 to-cyan-500 p-3 rounded-xl shadow-lg shadow-purple-500/50">
                  <Wallet className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
                    Gestore Spese
                  </h1>
                  <p className="text-gray-400 text-sm">Controlla le tue finanze</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-4 rounded-full shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all hover:scale-110 active:scale-95"
              >
                <Plus className="w-8 h-8" />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <SalarySettings
            currentSalary={data.settings.monthlySalary}
            onUpdate={handleUpdateSalary}
          />

          <Dashboard
            totalIncome={data.settings.monthlySalary}
            totalExpenses={totalExpenses}
            balance={balance}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PieChart expenses={monthlyExpenses} />
            <ExpenseList expenses={monthlyExpenses} onDelete={handleDeleteExpense} />
          </div>
        </main>

        <AddExpenseModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddExpense}
        />
      </div>
    </div>
  );
}

export default App;
