import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

export const SummaryCard = ({ title, amount, icon: Icon, type = 'balance' }) => {
  const isPositive = type === 'income' || type === 'balance';
  const backgroundColor = type === 'income' ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' :
                         type === 'expense' ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' :
                         'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
  
  const iconColor = type === 'income' ? 'text-green-600 dark:text-green-400' :
                   type === 'expense' ? 'text-red-600 dark:text-red-400' :
                   'text-blue-600 dark:text-blue-400';

  return (
    <div className={`card border ${backgroundColor}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">${Math.abs(amount).toFixed(2)}</p>
        </div>
        <div className={`p-3 rounded-lg ${iconColor} bg-white dark:bg-gray-800`}>
          {Icon ? <Icon size={24} /> : (isPositive ? <TrendingUp size={24} /> : <TrendingDown size={24} />)}
        </div>
      </div>
    </div>
  );
};
