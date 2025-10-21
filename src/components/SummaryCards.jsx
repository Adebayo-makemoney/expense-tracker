import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { formatCurrency } from '../utils/formatters';

const SummaryCards = () => {
  const { 
    getTotalExpenses, 
    budget, 
    expenses, 
    getBudgetProgress, 
    getBudgetStatus 
  } = useExpense();
  
  const totalExpenses = getTotalExpenses();
  const remainingBudget = budget - totalExpenses;
  const budgetUsagePercentage = getBudgetProgress();
  const budgetStatus = getBudgetStatus();

  const statusColors = {
    critical: 'bg-red-500',
    warning: 'bg-yellow-500',
    good: 'bg-green-500'
  };

  const statusConfig = {
    critical: {
      bg: 'from-red-500 to-red-600',
      icon: 'bg-red-400',
      text: 'text-red-100'
    },
    warning: {
      bg: 'from-yellow-500 to-yellow-600',
      icon: 'bg-yellow-400',
      text: 'text-yellow-100'
    },
    good: {
      bg: 'from-green-500 to-green-600',
      icon: 'bg-green-400',
      text: 'text-green-100'
    }
  };

  const currentStatus = statusConfig[budgetStatus];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* Total Spending Card */}
      <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium">Total Spending</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(totalExpenses)}</p>
            <p className="text-blue-100 text-sm mt-2">{expenses.length} transactions</p>
          </div>
          <div className="p-3 bg-blue-400 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
        </div>
      </div>

      {/* Budget Card */}
      <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Monthly Budget</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(budget)}</p>
            <p className="text-green-100 text-sm mt-2">
              {remainingBudget >= 0 
                ? `Remaining: ${formatCurrency(remainingBudget)}`
                : `Overspent: ${formatCurrency(Math.abs(remainingBudget))}`
              }
            </p>
          </div>
          <div className="p-3 bg-green-400 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Budget Progress Card */}
      <div className={`card bg-gradient-to-br ${currentStatus.bg} text-white`}>
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className={`font-medium ${currentStatus.text}`}>Budget Usage</p>
            <p className="text-lg font-bold">{budgetUsagePercentage.toFixed(1)}%</p>
          </div>
          
          <div className="w-full bg-black bg-opacity-20 rounded-full h-3 mb-2">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${statusColors[budgetStatus]}`}
              style={{ width: `${Math.min(budgetUsagePercentage, 100)}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className={currentStatus.text}>Spent: {formatCurrency(totalExpenses)}</span>
            <span className={currentStatus.text}>
              {remainingBudget >= 0 
                ? `Left: ${formatCurrency(remainingBudget)}`
                : `Over: ${formatCurrency(Math.abs(remainingBudget))}`
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;