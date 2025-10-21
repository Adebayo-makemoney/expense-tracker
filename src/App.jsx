import React, { useState } from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryCards from './components/SummaryCards';
import CategoryPieChart from './components/Charts/CategoryPieChart';
import MonthlyTrendChart from './components/Charts/MonthlyTrendChart';
import BudgetSettings from './components/BudgetSettings';

function App() {
  const [editingExpense, setEditingExpense] = useState(null);

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  return (
    <ExpenseProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">CoinTrack</h1>
                <p className="text-gray-600 mt-1">Your Personal Expense Tracker</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Summary Cards */}
          <SummaryCards />

          {/* Budget Settings */}
          <BudgetSettings />

          {/* Expense Form */}
          <ExpenseForm 
            expenseToEdit={editingExpense}
            onCancelEdit={handleCancelEdit}
          />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <CategoryPieChart />
            <MonthlyTrendChart />
          </div>

          {/* Expense List */}
          <ExpenseList onEditExpense={handleEditExpense} />
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-gray-600">
              <p>Built with React, Chart.js, and Tailwind CSS</p>
            </div>
          </div>
        </footer>
      </div>
    </ExpenseProvider>
  );
}

export default App;