export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  description?: string;
}

export interface Settings {
  monthlySalary: number;
}

export interface AppData {
  expenses: Expense[];
  settings: Settings;
}
