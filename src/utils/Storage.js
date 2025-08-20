// Storage utility functions for localStorage operations

const STORAGE_KEYS = {
  TRANSACTIONS: "expense-tracker-transactions",
  SETTINGS: "expense-tracker-settings",
  USER_PREFERENCES: "expense-tracker-preferences",
};

// Check if localStorage is available
const isLocalStorageAvailable = () => {
  try {
    const test = "localStorage-test";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    console.warn("localStorage is not available:", error);
    return false;
  }
};

// Generic function to save data to localStorage
export const saveToStorage = (key, data) => {
  if (!isLocalStorageAvailable()) {
    console.warn("localStorage is not available. Data will not persist.");
    return false;
  }

  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Error saving to localStorage:", error);
    return false;
  }
};

// Generic function to load data from localStorage
export const loadFromStorage = (key, defaultValue = null) => {
  if (!isLocalStorageAvailable()) {
    return defaultValue;
  }

  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error("Error loading from localStorage:", error);
    return defaultValue;
  }
};

// Remove item from localStorage
export const removeFromStorage = (key) => {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error("Error removing from localStorage:", error);
    return false;
  }
};

// Clear all app data from localStorage
export const clearAllStorage = () => {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error("Error clearing localStorage:", error);
    return false;
  }
};

// Get storage usage information
export const getStorageInfo = () => {
  if (!isLocalStorageAvailable()) {
    return { available: false, usage: 0 };
  }

  try {
    let totalSize = 0;
    const items = {};

    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      const item = localStorage.getItem(key);
      const size = item ? new Blob([item]).size : 0;
      items[name] = {
        key,
        size,
        sizeFormatted: formatBytes(size),
      };
      totalSize += size;
    });

    return {
      available: true,
      totalSize,
      totalSizeFormatted: formatBytes(totalSize),
      items,
    };
  } catch (error) {
    console.error("Error getting storage info:", error);
    return { available: false, usage: 0 };
  }
};

// Format bytes to human readable format
const formatBytes = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Specific functions for transactions
export const saveTransactions = (transactions) => {
  return saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
};

export const loadTransactions = () => {
  return loadFromStorage(STORAGE_KEYS.TRANSACTIONS, []);
};

export const clearTransactions = () => {
  return removeFromStorage(STORAGE_KEYS.TRANSACTIONS);
};

// Backup and restore functions
export const createBackup = () => {
  const backup = {
    timestamp: new Date().toISOString(),
    version: "1.0",
    data: {
      transactions: loadTransactions(),
    },
  };

  return backup;
};

export const restoreFromBackup = (backupData) => {
  try {
    if (!backupData.data || !Array.isArray(backupData.data.transactions)) {
      throw new Error("Invalid backup format");
    }

    const success = saveTransactions(backupData.data.transactions);

    if (success) {
      return {
        success: true,
        message: `Successfully restored ${
          backupData.data.transactions.length
        } transactions from backup created on ${new Date(
          backupData.timestamp
        ).toLocaleDateString()}`,
      };
    } else {
      throw new Error("Failed to save restored data");
    }
  } catch (error) {
    return {
      success: false,
      message: `Error restoring backup: ${error.message}`,
    };
  }
};

export { STORAGE_KEYS };
