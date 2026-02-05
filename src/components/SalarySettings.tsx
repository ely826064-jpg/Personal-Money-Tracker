import { DollarSign, Save } from 'lucide-react';
import { useState } from 'react';

interface SalarySettingsProps {
  currentSalary: number;
  onUpdate: (salary: number) => void;
}

export default function SalarySettings({ currentSalary, onUpdate }: SalarySettingsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [salary, setSalary] = useState(currentSalary.toString());

  const handleSave = () => {
    const newSalary = parseFloat(salary);
    if (newSalary >= 0) {
      onUpdate(newSalary);
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-cyan-500/30 shadow-lg shadow-cyan-500/20 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <DollarSign className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold text-white">Stipendio Mensile</h3>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
          >
            Modifica
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="flex gap-3">
          <input
            type="number"
            step="0.01"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="flex-1 bg-gray-800/50 border border-cyan-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            placeholder="0.00"
          />
          <button
            onClick={handleSave}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-2 rounded-lg transition-all flex items-center gap-2 font-medium shadow-lg shadow-cyan-500/30"
          >
            <Save className="w-4 h-4" />
            Salva
          </button>
        </div>
      ) : (
        <p className="text-3xl font-bold text-cyan-400">€{currentSalary.toFixed(2)}</p>
      )}
    </div>
  );
}
