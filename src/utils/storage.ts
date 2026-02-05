import { AppData, Expense, Settings } from '../types';

const STORAGE_KEY = 'expense-tracker-data';

const defaultData: AppData = {
  expenses: [],
  settings: {
    monthlySalary: 0,
  },
};

export const loadData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }
  return defaultData;
};

export const saveData = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

export const addExpense = (expense: Omit<Expense, 'id'>): void => {
  const data = loadData();
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
  };
  data.expenses.push(newExpense);
  saveData(data);
};

export const deleteExpense = (id: string): void => {
  const data = loadData();
  data.expenses = data.expenses.filter((e) => e.id !== id);
  saveData(data);
};

export const updateSettings = (settings: Partial<Settings>): void => {
  const data = loadData();
  data.settings = { ...data.settings, ...settings };
  saveData(data);
};
