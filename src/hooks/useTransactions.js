import { useState, useEffect } from "react";

const STORAGE_KEY = "expense-tracker-transactions";

export const useTransactions = () => {
  // Safe initial state: localStorage se sync read
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.error("Error saving transactions:", error);
    }
  }, [transactions]);

  // Add new transaction
  const addTransaction = (transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: Date.now(),
      amount: Number(transactionData.amount || 0), // ensure number
      date: new Date().toISOString().split("T")[0],
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Update transaction
  const updateTransaction = (id, transactionData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...transactionData, id } : t))
    );
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Clear all transactions
  const clearAllTransactions = () => {
    if (
      window.confirm(
        "Are you sure you want to delete all transactions? This cannot be undone."
      )
    ) {
      setTransactions([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // Calculate totals
  const calculateTotals = () => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return { income, expense, balance: income - expense };
  };

  // Filter transactions
  const getFilteredTransactions = (searchTerm, selectedCategory) => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || t.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  };

  // Prepare chart data
  const getChartData = () => {
    const expensesByCategory = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {});

    const totalExpense = calculateTotals().expense;

    return Object.entries(expensesByCategory).map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpense
        ? ((amount / totalExpense) * 100).toFixed(1)
        : "0",
    }));
  };

  // Export transactions as JSON
  const exportData = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const fileName = `expense-tracker-backup-${
      new Date().toISOString().split("T")[0]
    }.json`;
    const link = document.createElement("a");
    link.href = dataUri;
    link.download = fileName;
    link.click();
  };

  // Import transactions from JSON
  const importData = (jsonData) => {
    try {
      const imported = JSON.parse(jsonData);
      if (Array.isArray(imported)) {
        setTransactions(imported);
        return {
          success: true,
          message: `Imported ${imported.length} transactions.`,
        };
      } else {
        return { success: false, message: "Invalid JSON: expected array." };
      }
    } catch {
      return {
        success: false,
        message: "Error parsing JSON. Check file format.",
      };
    }
  };

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAllTransactions,
    calculateTotals,
    getFilteredTransactions,
    getChartData,
    exportData,
    importData,
  };
};
