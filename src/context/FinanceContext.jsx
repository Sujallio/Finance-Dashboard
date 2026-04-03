import React, { createContext, useContext, useState, useEffect } from 'react';

// Mock data
const MOCK_TRANSACTIONS = [
  { id: 1, date: '2024-03-25', amount: 150.00, category: 'Food', type: 'expense', description: 'Grocery Shopping' },
  { id: 2, date: '2024-03-24', amount: 2500.00, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 3, date: '2024-03-23', amount: 1200.00, category: 'Rent', type: 'expense', description: 'Apartment Rent' },
  { id: 4, date: '2024-03-22', amount: 45.99, category: 'Entertainment', type: 'expense', description: 'Movie Ticket' },
  { id: 5, date: '2024-03-21', amount: 89.50, category: 'Utilities', type: 'expense', description: 'Electricity Bill' },
  { id: 6, date: '2024-03-20', amount: 500.00, category: 'Transportation', type: 'expense', description: 'Gas & Maintenance' },
  { id: 7, date: '2024-03-19', amount: 220.00, category: 'Food', type: 'expense', description: 'Restaurant Dinner' },
  { id: 8, date: '2024-03-18', amount: 75.00, category: 'Health', type: 'expense', description: 'Gym Membership' },
  { id: 9, date: '2024-03-17', amount: 3000.00, category: 'Freelance', type: 'income', description: 'Project Payment' },
  { id: 10, date: '2024-03-16', amount: 199.99, category: 'Shopping', type: 'expense', description: 'New Headphones' },
  { id: 11, date: '2024-03-15', amount: 50.00, category: 'Food', type: 'expense', description: 'Lunch with friends' },
  { id: 12, date: '2024-03-14', amount: 900.00, category: 'Insurance', type: 'expense', description: 'Health Insurance' },
  { id: 13, date: '2024-03-13', amount: 120.00, category: 'Entertainment', type: 'expense', description: 'Concert Tickets' },
  { id: 14, date: '2024-03-12', amount: 250.00, category: 'Education', type: 'expense', description: 'Online Course' },
  { id: 15, date: '2024-03-11', amount: 1500.00, category: 'Bonus', type: 'income', description: 'Performance Bonus' },
];

const FinanceContext = createContext();

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });
  
  const [role, setRole] = useState(() => {
    return localStorage.getItem('userRole') || 'viewer';
  });
  
  const [filters, setFilters] = useState({
    searchTerm: '',
    categoryFilter: '',
    typeFilter: ''
  });
  
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save role to localStorage
  useEffect(() => {
    localStorage.setItem('userRole', role);
  }, [role]);

  // Save dark mode to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const getFilteredTransactions = () => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                           t.category.toLowerCase().includes(filters.searchTerm.toLowerCase());
      const matchesCategory = !filters.categoryFilter || t.category === filters.categoryFilter;
      const matchesType = !filters.typeFilter || t.type === filters.typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    });
  };

  const getTotalBalance = () => {
    return transactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount;
    }, 0);
  };

  const getTotalIncome = () => {
    return transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
  };

  const getTotalExpenses = () => {
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
  };

  const getSpendingByCategory = () => {
    const spending = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      });
    return Object.entries(spending)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  };

  const getMonthlyData = () => {
    const monthlyData = {};
    transactions.forEach(t => {
      const month = t.date.substring(0, 7);
      if (!monthlyData[month]) {
        monthlyData[month] = { month, income: 0, expenses: 0 };
      }
      if (t.type === 'income') {
        monthlyData[month].income += t.amount;
      } else {
        monthlyData[month].expenses += t.amount;
      }
    });
    return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month)).slice(-6);
  };

  const getCategories = () => {
    const categories = new Set(transactions.map(t => t.category));
    return Array.from(categories).sort();
  };

  const getInsights = () => {
    const spending = getSpendingByCategory();
    const topCategory = spending[0];
    const avgExpense = getTotalExpenses() / transactions.filter(t => t.type === 'expense').length;
    
    return {
      topCategory: topCategory || { category: 'N/A', amount: 0 },
      avgExpense: avgExpense || 0,
      expenseCount: transactions.filter(t => t.type === 'expense').length,
      incomeCount: transactions.filter(t => t.type === 'income').length
    };
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      role,
      setRole,
      filters,
      setFilters,
      darkMode,
      setDarkMode,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      getFilteredTransactions,
      getTotalBalance,
      getTotalIncome,
      getTotalExpenses,
      getSpendingByCategory,
      getMonthlyData,
      getCategories,
      getInsights
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
