import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';

const ExpenseForm = ({ expenseToEdit, onCancelEdit }) => {
  const { addExpense, updateExpense, categories } = useExpense();
  
  const [formData, setFormData] = useState({
    description: expenseToEdit?.description || '',
    amount: expenseToEdit?.amount || '',
    category: expenseToEdit?.category || categories[0],
    date: expenseToEdit?.date || new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.description.trim() || !formData.amount || formData.amount <= 0) {
      alert('Please fill in all fields with valid values');
      return;
    }

    const expenseData = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (expenseToEdit) {
      updateExpense(expenseToEdit.id, expenseData);
      onCancelEdit();
    } else {
      addExpense(expenseData);
    }

    setFormData({
      description: '',
      amount: '',
      category: categories[0],
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="card mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {expenseToEdit ? 'Edit Expense' : 'Add New Expense'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter expense description"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount ($)
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="input-field"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
              required
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" className="btn-primary">
            {expenseToEdit ? 'Update Expense' : 'Add Expense'}
          </button>
          
          {expenseToEdit && (
            <button 
              type="button" 
              onClick={onCancelEdit}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;