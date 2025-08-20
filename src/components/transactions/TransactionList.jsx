import React from "react";
import { IndianRupee } from "lucide-react";
import TransactionItem from "./TransactionItem";

const TransactionList = ({ transactions, onDelete, onEdit }) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-md">
        <div className="text-gray-400 mb-4">
          <IndianRupee size={64} className="mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          No Transactions Found
        </h3>
        <p className="text-gray-500">
          Add your first transaction to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b">
        <h3 className="font-semibold text-gray-800">
          Recent Transactions ({transactions.length})
        </h3>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
