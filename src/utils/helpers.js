// Format currency with Indian Rupee symbol
export const formatCurrency = (amount) => {
  return `₹${amount.toLocaleString()}`;
};

// Get current date in YYYY-MM-DD format
export const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};

// Calculate percentage
export const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(1);
};

// Group transactions by month
export const groupTransactionsByMonth = (transactions) => {
  return transactions.reduce((acc, transaction) => {
    const month = transaction.date ? transaction.date.substring(0, 7) : getCurrentDate().substring(0, 7);
    if (!acc[month]) {
      acc[month] = { month, income: 0, expense: 0 };
    }
    if (transaction.type === 'income') {
      acc[month].income += transaction.amount;
    } else {
      acc[month].expense += transaction.amount;
    }
    return acc;
  }, {});
};

// Get monthly chart data
export const getMonthlyChartData = (transactions) => {
  const monthlyData = groupTransactionsByMonth(transactions);
  return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
};

// Validate transaction form data
export const validateTransactionForm = (formData) => {
  const errors = {};

  if (!formData.amount || formData.amount <= 0) {
    errors.amount = 'Amount must be greater than 0';
  }

  if (!formData.description || formData.description.trim() === '') {
    errors.description = 'Description is required';
  }

  if (!formData.category) {
    errors.category = 'Category is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};