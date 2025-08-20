import React from 'react';
import { TABS } from '../../utils/constants';

const TabNavigation = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex justify-center mb-6">
      <div className="bg-white rounded-lg p-1 shadow-md">
        <button
          onClick={() => onTabChange(TABS.TRANSACTIONS)}
          className={`px-6 py-2 rounded-md transition-all ${
            activeTab === TABS.TRANSACTIONS 
            ? 'bg-blue-500 text-white shadow-md' 
            : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Transactions
        </button>
        <button
          onClick={() => onTabChange(TABS.STATISTICS)}
          className={`px-6 py-2 rounded-md transition-all ${
            activeTab === TABS.STATISTICS 
            ? 'bg-blue-500 text-white shadow-md' 
            : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Statistics
        </button>
      </div>
    </div>
  );
};

export default TabNavigation;