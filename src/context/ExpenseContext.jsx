import React, { createContext, useContext, useReducer } from 'react';
import { useExpensesStorage, useBudgetStorage } from '../hooks/useLocalStorage';
import { calculateCategoryTotals, calculateMonthlyTotals, calculateBudgetProgress, getBudgetStatus, filterExpensesByDateRange, sortExpenses } from '../utils/calculations';

const ExpenseContext = createContext();

const expenseReducer = (state, action) => {
  switch (action.type) {
    case 'SET_EXPENSES':
      return { ...state, expenses: action.payload };
    case 'ADD_EXPENSE':
      const newExpenses = [...state.expenses, action.payload];
      return { ...state, expenses: newExpenses };
    case 'UPDATE_EXPENSE':
      const updatedExpenses = state.expenses.map(expense =>
        expense.id === action.payload.id ? action.payload : expense
      );
      return { ...state, expenses: updatedExpenses };
    case 'DELETE_EXPENSE':
      const filteredExpenses = state.expenses.filter(expense => expense.id !== action.payload);
      return { ...state, expenses: filteredExpenses };
    case 'SET_BUDGET':
      return { ...state, budget: action.payload };
    default:
      return state;
  }
};

const initialCategories = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Other'
];

const initialState = {
  expenses: [],
  budget: 3000,
  categories: initialCategories
};

export const ExpenseProvider = ({ children }) => {
  const [storedExpenses, setStoredExpenses] = useExpensesStorage();
  const [storedBudget, setStoredBudget] = useBudgetStorage();
  
  const [state, dispatch] = useReducer(expenseReducer, {
    ...initialState,
    expenses: storedExpenses,
    budget: storedBudget
  });

  // Sync state with localStorage
  React.useEffect(() => {
    setStoredExpenses(state.expenses);
  }, [state.expenses, setStoredExpenses]);

  React.useEffect(() => {
    setStoredBudget(state.budget);
  }, [state.budget, setStoredBudget]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_EXPENSE', payload: newExpense });
  };

  const updateExpense = (id, updatedExpense) => {
    dispatch({ type: 'UPDATE_EXPENSE', payload: { ...updatedExpense, id } });
  };

  const deleteExpense = (id) => {
    dispatch({ type: 'DELETE_EXPENSE', payload: id });
  };

  const setBudget = (budget) => {
    dispatch({ type: 'SET_BUDGET', payload: budget });
  };

  const getExpensesByCategory = () => {
    return calculateCategoryTotals(state.expenses);
  };

  const getExpensesByDate = (days = 30) => {
    return filterExpensesByDateRange(state.expenses, days);
  };

  const getMonthlyTrends = () => {
    return calculateMonthlyTotals(state.expenses);
  };

  const getTotalExpenses = () => {
    return state.expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getBudgetProgress = () => {
    const totalExpenses = getTotalExpenses();
    return calculateBudgetProgress(totalExpenses, state.budget);
  };

  const getBudgetStatus = () => {
    const progress = getBudgetProgress();
    return progress >= 90 ? 'critical' : progress >= 75 ? 'warning' : 'good';
  };

  const getFilteredAndSortedExpenses = (filterCategory = 'All', sortBy = 'date-desc') => {
    let filtered = state.expenses;
    
    if (filterCategory !== 'All') {
      filtered = filtered.filter(expense => expense.category === filterCategory);
    }
    
    return sortExpenses(filtered, sortBy);
  };

  const value = {
    ...state,
    addExpense,
    updateExpense,
    deleteExpense,
    setBudget,
    getExpensesByCategory,
    getExpensesByDate,
    getMonthlyTrends,
    getTotalExpenses,
    getBudgetProgress,
    getBudgetStatus,
    getFilteredAndSortedExpenses
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};