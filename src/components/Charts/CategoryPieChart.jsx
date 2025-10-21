import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { useExpense } from '../../context/ExpenseContext';

ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryPieChart = () => {
  const { getExpensesByCategory, categories } = useExpense();
  const expensesByCategory = getExpensesByCategory();

  const categoryColors = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
    '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
  ];

  const data = {
    labels: Object.keys(expensesByCategory),
    datasets: [
      {
        data: Object.values(expensesByCategory),
        backgroundColor: categoryColors,
        borderColor: categoryColors.map(color => color),
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
          }
        }
      }
    },
  };

  const hasData = Object.keys(expensesByCategory).length > 0;

  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Spending by Category</h3>
      {hasData ? (
        <div className="h-80">
          <Pie data={data} options={options} />
        </div>
      ) : (
        <div className="h-80 flex items-center justify-center text-gray-500">
          No data available for chart
        </div>
      )}
    </div>
  );
};

export default CategoryPieChart;