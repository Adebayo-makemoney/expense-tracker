import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useExpense } from '../../context/ExpenseContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const MonthlyTrendChart = () => {
  const { expenses } = useExpense();

  // Group expenses by month
  const monthlyData = expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    const monthYear = date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
    
    acc[monthYear] = (acc[monthYear] || 0) + expense.amount;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(monthlyData),
    datasets: [
      {
        label: 'Total Spending',
        data: Object.values(monthlyData),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `$${context.parsed.y.toFixed(2)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value;
          }
        }
      }
    },
  };

  const hasData = Object.keys(monthlyData).length > 0;

  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Monthly Spending Trend</h3>
      {hasData ? (
        <div className="h-80">
          <Bar data={data} options={options} />
        </div>
      ) : (
        <div className="h-80 flex items-center justify-center text-gray-500">
          No data available for chart
        </div>
      )}
    </div>
  );
};

export default MonthlyTrendChart;