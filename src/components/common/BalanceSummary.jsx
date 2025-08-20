import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

const BalanceSummary = ({ totals }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Income Card */}
      <div className="bg-gradient-to-r from-green-400 to-green-500 text-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100">Total Income</p>
            <p className="text-2xl font-bold">{formatCurrency(totals.income)}</p>
          </div>
          <TrendingUp size={32} className="text-green-200" />
        </div>
      </div>
      
      {/* Total Expense Card */}
      <div className="bg-gradient-to-r from-red-400 to-red-500 text-white p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-red-100">Total Expense</p>
            <p className="text-2xl font-bold">{formatCurrency(totals.expense)}</p>
          </div>
          <TrendingDown size={32} className="text-red-200" />
        </div>
      </div>
      
      {/* Balance Card */}
      <div className={`bg-gradient-to-r ${totals.balance >= 0 ? 'from-blue-400 to-blue-500' : 'from-orange-400 to-orange-500'} text-white p-6 rounded-xl shadow-lg`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100">Balance</p>
            <p className="text-2xl font-bold">{formatCurrency(totals.balance)}</p>
          </div>
          <Wallet size={32} className="text-blue-200" />
        </div>
      </div>
    </div>
  );
};

export default BalanceSummary;