import React, { useState } from "react";
import Header from "./components/layout/Header";
import TabNavigation from "./components/layout/TabNavigation";
import BalanceSummary from "./components/common/BalanceSummary";
import TransactionForm from "./components/forms/TransactionForm";
import FilterSearchBar from "./components/transactions/FilterSearchBar";
import TransactionList from "./components/transactions/TransactionList";
import StatisticsDashboard from "./components/common/StatisticsDashboard";
import { Plus } from "lucide-react";
import { useTransactions } from "./hooks/useTransactions";

const ExpenseTracker = () => {
  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    calculateTotals,
    getChartData,
    getFilteredTransactions,
  } = useTransactions();

  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("transactions");

  // Handle transaction form submission
  const handleTransactionSubmit = (transactionData) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData);
      setEditingTransaction(null);
    } else {
      addTransaction(transactionData);
    }
    setShowForm(false);
  };

  // Handle transaction editing
  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  // Handle form cancellation
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTransaction(null);
  };

  // Get filtered transactions
  const filteredTransactions = getFilteredTransactions(
    searchTerm,
    selectedCategory
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto p-4">
        {/* Header */}
        <Header />

        {/* Balance Summary */}
        <BalanceSummary totals={calculateTotals()} />

        {/* Navigation Tabs */}
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "transactions" && (
          <>
            {/* Add Transaction Button */}
            <div className="text-center mb-6">
              <button
                onClick={() => {
                  setShowForm(true);
                  setEditingTransaction(null);
                }}
                className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all shadow-lg transform hover:scale-105 flex items-center gap-2 mx-auto"
              >
                <Plus size={20} />
                Add New Transaction
              </button>
            </div>

            {/* Transaction Form Modal */}
            {showForm && (
              <TransactionForm
                onSubmit={handleTransactionSubmit}
                onCancel={handleFormCancel}
                editingTransaction={editingTransaction}
              />
            )}

            {/* Filter and Search */}
            <FilterSearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            {/* Transaction List */}
            <TransactionList
              transactions={filteredTransactions}
              onDelete={deleteTransaction}
              onEdit={handleEditTransaction}
            />
          </>
        )}

        {activeTab === "statistics" && (
          <StatisticsDashboard
            chartData={getChartData()}
            totals={calculateTotals()}
            transactions={transactions}
          />
        )}
      </div>
    </div>
  );
};

export default ExpenseTracker;
