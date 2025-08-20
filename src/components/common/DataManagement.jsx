import { useState } from "react";
import {
  Download,
  Upload,
  Trash2,
  Database,
  AlertTriangle,
} from "lucide-react";

const DataManagement = ({
  onExportData,
  onImportData,
  onClearAllData,
  transactionCount,
}) => {
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [importMessage, setImportMessage] = useState("");

  // Handle file import
  const handleFileImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type !== "application/json") {
      setImportMessage("Please select a valid JSON file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = onImportData(e.target.result);
        setImportMessage(result.message);

        // Clear message after 5 seconds
        setTimeout(() => setImportMessage(""), 5000);
      } catch {
        setImportMessage("Error reading file. Please try again.");
      }
    };
    reader.readAsText(file);

    // Reset file input
    event.target.value = "";
  };

  // Handle clear all data
  const handleClearAll = () => {
    onClearAllData();
    setShowConfirmClear(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Database className="text-blue-600" size={24} />
        <h3 className="text-lg font-semibold text-gray-800">Data Management</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Export Data */}
        <div className="text-center">
          <button
            onClick={onExportData}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            disabled={transactionCount === 0}
          >
            <Download size={20} />
            Export Data
          </button>
          <p className="text-sm text-gray-500 mt-2">
            Download your data as JSON backup
          </p>
        </div>

        {/* Import Data */}
        <div className="text-center">
          <label className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer">
            <Upload size={20} />
            Import Data
            <input
              type="file"
              accept=".json"
              onChange={handleFileImport}
              className="hidden"
            />
          </label>
          <p className="text-sm text-gray-500 mt-2">Upload JSON backup file</p>
        </div>

        {/* Clear All Data */}
        <div className="text-center">
          <button
            onClick={() => setShowConfirmClear(true)}
            className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            disabled={transactionCount === 0}
          >
            <Trash2 size={20} />
            Clear All
          </button>
          <p className="text-sm text-gray-500 mt-2">Delete all transactions</p>
        </div>
      </div>

      {/* Import Message */}
      {importMessage && (
        <div
          className={`mt-4 p-3 rounded-lg ${
            importMessage.includes("Success")
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-red-100 text-red-700 border border-red-200"
          }`}
        >
          {importMessage}
        </div>
      )}

      {/* Storage Info */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Current Data:</strong> {transactionCount} transactions stored
          locally
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Data is automatically saved to your browser's local storage
        </p>
      </div>

      {/* Confirmation Modal for Clear All */}
      {showConfirmClear && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md mx-4">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="text-red-500" size={24} />
              <h3 className="text-lg font-semibold text-gray-800">
                Confirm Delete
              </h3>
            </div>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete all {transactionCount}{" "}
              transactions? This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmClear(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataManagement;
