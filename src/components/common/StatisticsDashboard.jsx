import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { CHART_COLORS } from "../../utils/constants";
import { formatCurrency, getMonthlyChartData } from "../../utils/helpers";

const StatisticsDashboard = ({ chartData, totals, transactions }) => {
  const monthlyChartData = getMonthlyChartData(transactions);

  // Calculate additional statistics
  const getStatistics = () => {
    const expenseTransactions = transactions.filter(
      (t) => t.type === "expense"
    );
    const highestExpense =
      expenseTransactions.length > 0
        ? Math.max(...expenseTransactions.map((t) => t.amount))
        : 0;

    const averageTransaction =
      transactions.length > 0
        ? Math.round((totals.income + totals.expense) / transactions.length)
        : 0;

    const savingsRate =
      totals.income > 0
        ? Math.round((totals.balance / totals.income) * 100)
        : 0;

    return {
      totalTransactions: transactions.length,
      averageTransaction,
      highestExpense,
      savingsRate,
    };
  };

  const stats = getStatistics();

  return (
    <div className="space-y-8">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Transactions"
          value={stats.totalTransactions}
          color="blue"
        />
        <StatCard
          title="Avg Transaction"
          value={formatCurrency(stats.averageTransaction)}
          color="purple"
        />
        <StatCard
          title="Highest Expense"
          value={formatCurrency(stats.highestExpense)}
          color="red"
        />
        <StatCard
          title="Savings Rate"
          value={`${stats.savingsRate}%`}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart - Expense by Category */}
        <ChartCard title="Expense Breakdown">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) =>
                    `${category} (${percentage}%)`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart message="No expense data available" />
          )}
        </ChartCard>

        {/* Bar Chart - Monthly Overview */}
        <ChartCard title="Monthly Overview">
          {monthlyChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="income" fill="#10B981" name="Income" />
                <Bar dataKey="expense" fill="#EF4444" name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart message="No monthly data available" />
          )}
        </ChartCard>
      </div>
    </div>
  );
};

// Statistics Card Component
const StatCard = ({ title, value, color }) => {
  const colorClasses = {
    blue: "text-blue-600",
    purple: "text-purple-600",
    red: "text-red-600",
    green: "text-green-600",
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="font-semibold text-gray-600 mb-2">{title}</h3>
      <p className={`text-2xl font-bold ${colorClasses[color]}`}>{value}</p>
    </div>
  );
};

// Chart Card Component
const ChartCard = ({ title, children }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      {children}
    </div>
  );
};

// Empty Chart Component
const EmptyChart = ({ message }) => {
  return <div className="text-center py-16 text-gray-500">{message}</div>;
};

export default StatisticsDashboard;
