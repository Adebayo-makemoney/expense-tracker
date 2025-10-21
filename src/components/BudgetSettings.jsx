import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';

const BudgetSettings = () => {
  const { budget, setBudget } = useExpense();
  const [isEditing, setIsEditing] = useState(false);
  const [newBudget, setNewBudget] = useState(budget);

  const handleSave = () => {
    if (newBudget > 0) {
      setBudget(parseFloat(newBudget));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setNewBudget(budget);
    setIsEditing(false);
  };

  return (
    <div className="card mb-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Budget Settings</h3>
      
      <div className="flex items-center gap-4">
        {isEditing ? (
          <>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Monthly Budget ($)
              </label>
              <input
                type="number"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                className="input-field"
                min="0.01"
                step="0.01"
              />
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={handleSave} className="btn-primary">
                Save
              </button>
              <button onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Current Monthly Budget</p>
              <p className="text-2xl font-bold text-gray-900">
                ${budget.toLocaleString()}
              </p>
            </div>
            <button 
              onClick={() => setIsEditing(true)}
              className="btn-primary"
            >
              Edit Budget
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BudgetSettings;