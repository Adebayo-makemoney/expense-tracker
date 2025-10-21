export const calculateCategoryTotals = (expenses) => {
  return expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});
};

export const calculateMonthlyTotals = (expenses) => {
  return expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    const monthYear = date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
    
    acc[monthYear] = (acc[monthYear] || 0) + expense.amount;
    return acc;
  }, {});
};

export const calculateBudgetProgress = (totalExpenses, budget) => {
  if (budget <= 0) return 0;
  return Math.min((totalExpenses / budget) * 100, 100);
};

export const getBudgetStatus = (percentage) => {
  if (percentage >= 90) return 'critical';
  if (percentage >= 75) return 'warning';
  return 'good';
};

export const filterExpensesByDateRange = (expenses, days = 30) => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return expenses
    .filter(expense => new Date(expense.date) >= cutoffDate)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
};

export const sortExpenses = (expenses, sortBy) => {
  return [...expenses].sort((a, b) => {
    switch (sortBy) {
      case 'date-desc':
        return new Date(b.date) - new Date(a.date);
      case 'date-asc':
        return new Date(a.date) - new Date(b.date);
      case 'amount-desc':
        return b.amount - a.amount;
      case 'amount-asc':
        return a.amount - b.amount;
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });
};