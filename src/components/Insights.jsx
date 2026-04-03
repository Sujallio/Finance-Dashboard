import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { TrendingDown, Lightbulb } from 'lucide-react';

export const Insights = () => {
  const { getInsights, getTotalExpenses, transactions } = useFinance();
  const insights = getInsights();
  const monthlyExpense = getTotalExpenses();
  const hasTransactions = transactions.length > 0;

  if (!hasTransactions) {
    return (
      <div className="card">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Lightbulb size={24} className="text-yellow-500" />
          Insights
        </h2>
        <p className="text-gray-500 dark:text-gray-400">No transactions yet to generate insights.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Lightbulb size={24} className="text-yellow-500" />
        Insights
      </h2>
      
      <div className="space-y-4">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Top Spending Category</p>
          <p className="text-lg font-semibold mt-1 flex items-center gap-2">
            <TrendingDown size={18} className="text-red-500" />
            {insights.topCategory.category} (${insights.topCategory.amount.toFixed(2)})
          </p>
        </div>

        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Average Transaction Amount</p>
          <p className="text-lg font-semibold mt-1">${insights.avgExpense.toFixed(2)}</p>
        </div>

        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Transactions</p>
          <div className="flex gap-4 mt-2">
            <div>
              <p className="text-sm text-green-600 dark:text-green-400">Income: {insights.incomeCount}</p>
            </div>
            <div>
              <p className="text-sm text-red-600 dark:text-red-400">Expenses: {insights.expenseCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            💡 <span className="font-medium">Tip:</span> Your top spending category is <strong>{insights.topCategory.category}</strong>. 
            Consider reviewing your {insights.topCategory.category.toLowerCase()} expenses to find potential savings.
          </p>
        </div>
      </div>
    </div>
  );
};
