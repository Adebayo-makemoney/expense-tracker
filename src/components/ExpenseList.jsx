import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const ExpenseList = ({ onEditExpense }) => {
  const { getFilteredAndSortedExpenses, deleteExpense, categories } = useExpense();
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');

  const filteredExpenses = getFilteredAndSortedExpenses(filterCategory, sortBy);

  if (filteredExpenses.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="text-gray-500 text-lg mb-2">
          {filterCategory === 'All' ? 'No expenses yet' : 'No expenses found'}
        </div>
        <div className="text-gray-400">
          {filterCategory === 'All' 
            ? 'Add your first expense to get started!' 
            : 'Try selecting a different category.'
          }
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Expense History</h2>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="input-field sm:w-40"
          >
            <option value="All">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field sm:w-40"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filteredExpenses.map(expense => (
          <div
            key={expense.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-medium text-gray-900 truncate">
                  {expense.description}
                </h3>
                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                  {expense.category}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                {formatDate(expense.date)}
              </div>
            </div>

            <div className="flex items-center gap-3 ml-4">
              <div className="text-lg font-semibold text-gray-900">
                {formatCurrency(expense.amount)}
              </div>
              
              <div className="flex gap-1">
                <button
                  onClick={() => onEditExpense(expense)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150"
                  title="Edit expense"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this expense?')) {
                      deleteExpense(expense.id);
                    }
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
                  title="Delete expense"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Showing {filteredExpenses.length} expenses</span>
          {filterCategory !== 'All' && (
            <button
              onClick={() => setFilterCategory('All')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear filter
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseList;