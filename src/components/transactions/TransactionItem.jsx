import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { TRANSACTION_TYPES } from '../../utils/constants';

const TransactionItem = ({ transaction, onDelete, onEdit }) => {
  const isIncome = transaction.type === TRANSACTION_TYPES.INCOME;
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      onDelete(transaction.id);
    }
  };

  return (
    <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            {/* Transaction Type Icon */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isIncome ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}>
              {isIncome ? '💰' : '💸'}
            </div>
            
            {/* Transaction Details */}
            <div>
              <h4 className="font-medium text-gray-800">{transaction.description}</h4>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">
                  {transaction.category}
                </span>
                <span>{transaction.date}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Amount and Actions */}
        <div className="flex items-center gap-3">
          <span className={`font-bold text-lg ${
            isIncome ? 'text-green-600' : 'text-red-600'
          }`}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </span>
          
          <div className="flex gap-1">
            <button
              onClick={() => onEdit(transaction)}
              className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit transaction"
            >
              <Edit3 size={16} />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete transaction"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;