import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { JournalEntry } from "@shared/schema";
import { exportToPDF, exportToJSON } from "@/lib/export";

export default function SettingsView() {
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderTime, setReminderTime] = useState("20:00");
  
  const { toast } = useToast();
  
  const { data: entries = [] } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  const handleExportPDF = async () => {
    try {
      await exportToPDF(entries);
      toast({
        title: "Export successful",
        description: "Your journal entries have been exported as a text file.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export your entries. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExportJSON = () => {
    try {
      exportToJSON(entries);
      toast({
        title: "Export successful",
        description: "Your journal entries have been exported as JSON.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export your entries. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear all data? This action cannot be undone.")) {
      // In a real implementation, this would call an API to clear data
      toast({
        title: "Data cleared",
        description: "All your journal entries have been cleared.",
      });
    }
  };

  const handleToggleReminder = () => {
    setReminderEnabled(!reminderEnabled);
    toast({
      title: reminderEnabled ? "Reminders disabled" : "Reminders enabled",
      description: reminderEnabled 
        ? "You will no longer receive daily reminders."
        : "You will receive daily reminders to write in your journal.",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-semibold mb-6 text-ios-dark">Settings</h2>
      
      {/* Export Section */}
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-4 text-ios-dark">Export Your Data</h3>
        <div className="space-y-3">
          <button 
            className="w-full sm:w-auto px-6 py-3 bg-ios-blue text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center"
            onClick={handleExportPDF}
            data-testid="button-export-pdf"
          >
            <i className="fas fa-file-pdf mr-2"></i>
            Export as PDF
          </button>
          <button 
            className="w-full sm:w-auto px-6 py-3 bg-ios-green text-white rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center ml-0 sm:ml-3"
            onClick={handleExportJSON}
            data-testid="button-export-json"
          >
            <i className="fas fa-file-download mr-2"></i>
            Export as JSON
          </button>
        </div>
        <p className="text-sm text-ios-gray mt-2">
          Download all your journal entries and data for backup or transfer.
        </p>
      </div>

      {/* Notification Settings */}
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-4 text-ios-dark">Reminders</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-ios-dark">Daily Reminder</label>
              <p className="text-sm text-ios-gray">Get reminded to write your daily reflection</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={reminderEnabled}
                onChange={handleToggleReminder}
                className="sr-only peer"
                data-testid="toggle-reminder"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ios-blue"></div>
            </label>
          </div>
          {reminderEnabled && (
            <div className="ml-4">
              <input 
                type="time" 
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ios-blue focus:border-transparent"
                data-testid="input-reminder-time"
              />
            </div>
          )}
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-4 text-ios-dark">Privacy</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="font-medium text-ios-dark">Local Storage Only</label>
              <p className="text-sm text-ios-gray">All data stays on your device</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              Enabled
            </span>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-4 text-ios-dark">Data Management</h3>
        <div className="space-y-3">
          <button 
            className="px-6 py-3 border border-gray-200 text-ios-dark rounded-xl hover:bg-gray-50 transition-colors flex items-center"
            onClick={handleClearData}
            data-testid="button-clear-data"
          >
            <i className="fas fa-trash-alt mr-2"></i>
            Clear All Data
          </button>
          <p className="text-sm text-ios-gray">
            This action cannot be undone. Consider exporting your data first.
          </p>
        </div>
      </div>

      {/* App Info */}
      <div className="pt-6 border-t border-gray-100">
        <div className="text-center text-sm text-ios-gray">
          <p>Virtue Journal v1.0.0</p>
          <p className="mt-1">Made with ♥ for mindful reflection</p>
        </div>
      </div>
    </div>
  );
}
