import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Trash2, Edit2, Plus } from 'lucide-react';

export const TransactionList = () => {
  const { 
    getFilteredTransactions, 
    getCategories, 
    filters, 
    setFilters, 
    role, 
    addTransaction,
    deleteTransaction,
    transactions
  } = useFinance();

  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense'
  });

  const filteredTransactions = getFilteredTransactions();
  const categories = getCategories();

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (formData.description && formData.amount) {
      addTransaction({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({ description: '', amount: '', category: 'Food', type: 'expense' });
      setShowAddForm(false);
    }
  };

  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Transactions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.searchTerm}
            onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
            className="input"
          />

          <select
            value={filters.categoryFilter}
            onChange={(e) => setFilters({ ...filters, categoryFilter: e.target.value })}
            className="input"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={filters.typeFilter}
            onChange={(e) => setFilters({ ...filters, typeFilter: e.target.value })}
            className="input"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {role === 'admin' && (
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn btn-primary flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add Transaction
            </button>
          )}
        </div>

        {/* Add Transaction Form */}
        {showAddForm && role === 'admin' && (
          <form onSubmit={handleAddTransaction} className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-lg mb-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="input"
                required
              />
              <input
                type="number"
                placeholder="Amount"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="input"
                required
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="input"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="input"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <button type="submit" className="btn btn-primary">Add</button>
            </div>
          </form>
        )}
      </div>

      {/* Transactions List */}
      <div className="card overflow-x-auto">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No transactions found.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-semibold">Date</th>
                <th className="text-left py-3 px-4 font-semibold">Description</th>
                <th className="text-left py-3 px-4 font-semibold">Category</th>
                <th className="text-left py-3 px-4 font-semibold">Type</th>
                <th className="text-right py-3 px-4 font-semibold">Amount</th>
                {role === 'admin' && <th className="text-center py-3 px-4 font-semibold">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(transaction => (
                <tr key={transaction.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="py-3 px-4">{transaction.date}</td>
                  <td className="py-3 px-4">{transaction.description}</td>
                  <td className="py-3 px-4">{transaction.category}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    }`}>
                      {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </span>
                  </td>
                  <td className={`py-3 px-4 text-right font-semibold ${
                    transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </td>
                  {role === 'admin' && (
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleDeleteTransaction(transaction.id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors"
                        title="Delete transaction"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
