import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { getVirtueById } from "@/lib/virtues";
import { JournalEntry } from "@shared/schema";

interface JournalEditorProps {
  selectedVirtue: string;
  entry?: JournalEntry | null;
  date: string;
}

export default function JournalEditor({ selectedVirtue, entry, date }: JournalEditorProps) {
  const [content, setContent] = useState(entry?.content || "");
  const [wordCount, setWordCount] = useState(0);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isFocusMode, setIsFocusMode] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const saveEntryMutation = useMutation({
    mutationFn: async (data: { date: string; virtue: string; content: string; wordCount: string }) => {
      const response = await apiRequest("POST", "/api/journal-entries", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      setLastSaved(new Date());
      toast({
        title: "Entry saved",
        description: "Your journal entry has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save your journal entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteEntryMutation = useMutation({
    mutationFn: async (date: string) => {
      const response = await apiRequest("DELETE", `/api/journal-entries/${date}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      setContent("");
      setWordCount(0);
      setLastSaved(null);
      toast({
        title: "Entry deleted",
        description: "Your journal entry has been deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete your journal entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(word => word.length > 0).length;
    setWordCount(content.trim() === "" ? 0 : words);
  }, [content]);

  useEffect(() => {
    if (entry) {
      setContent(entry.content);
      setLastSaved(entry.updatedAt ? new Date(entry.updatedAt) : null);
    } else {
      setContent("");
      setLastSaved(null);
    }
  }, [entry]);

  // Auto-save functionality
  useEffect(() => {
    if (content && content !== (entry?.content || "")) {
      const timeoutId = setTimeout(() => {
        handleSave();
      }, 3000);

      return () => clearTimeout(timeoutId);
    }
  }, [content, selectedVirtue]);

  const handleSave = () => {
    if (!content.trim()) return;
    
    saveEntryMutation.mutate({
      date,
      virtue: selectedVirtue,
      content: content.trim(),
      wordCount: wordCount.toString(),
    });
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this entry? This action cannot be undone.")) {
      deleteEntryMutation.mutate(date);
    }
  };

  const handleExport = () => {
    if (!content.trim()) return;
    
    const exportData = {
      date,
      virtue: selectedVirtue,
      content: content.trim(),
      wordCount: wordCount.toString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `journal-entry-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const virtue = getVirtueById(selectedVirtue);
  const practices = virtue?.practices || [];
  const scriptures = virtue?.scriptures || [];

  const formatLastSaved = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-ios-dark">Today's Reflection</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-ios-gray" data-testid="word-count">
            {wordCount} words
          </span>
          <button 
            className="text-ios-blue text-sm hover:text-blue-700 transition-colors"
            onClick={handleSave}
            disabled={saveEntryMutation.isPending}
            data-testid="button-save"
          >
            <i className="fas fa-save mr-1"></i>
            {saveEntryMutation.isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Virtue description and practices */}
      {virtue && (
        <div className="bg-blue-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-ios-blue">
              <i className="fas fa-bookmark mr-2"></i>
              {virtue.name} - {virtue.category}
            </h3>
          </div>
          <p className="text-sm text-gray-700 mb-3 italic">{virtue.description}</p>
          
          <div className="mb-3">
            <h4 className="text-sm font-medium text-gray-800 mb-2">Today I will practice {virtue.name.toLowerCase()} by...</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              {practices.map((practice: string, index: number) => (
                <li key={index}>• {practice}</li>
              ))}
            </ul>
          </div>
          
          {/* Scripture Texts */}
          {virtue.scriptureTexts && virtue.scriptureTexts.length > 0 && (
            <div className="pt-3 border-t border-blue-200">
              <h4 className="text-sm font-medium text-gray-800 mb-2">Scripture:</h4>
              <div className="space-y-2">
                {virtue.scriptureTexts.map((scriptureText: string, index: number) => (
                  <div key={index} className="text-xs text-gray-600 italic bg-blue-50 p-2 rounded">
                    "{scriptureText}"
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Philosophical Quotes */}
          {virtue.philosophicalQuotes && virtue.philosophicalQuotes.length > 0 && (
            <div className="pt-3 border-t border-blue-200">
              <h4 className="text-sm font-medium text-gray-800 mb-2">Classical Wisdom:</h4>
              <div className="space-y-2">
                {virtue.philosophicalQuotes.map((quote: string, index: number) => (
                  <div key={index} className="text-xs text-gray-600 italic bg-amber-50 p-2 rounded">
                    "{quote}"
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Writing Interface */}
      <div className={`relative ${isFocusMode ? 'fixed inset-0 z-50 bg-white p-8' : ''}`}>
        <textarea
          className={`w-full p-4 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-ios-blue focus:border-transparent transition-all duration-200 placeholder-gray-400 ${
            isFocusMode ? 'h-full text-lg leading-relaxed border-none focus:ring-0' : 'h-64'
          }`}
          placeholder={`Begin your reflection... How did ${virtue?.name.toLowerCase()} show up in your day?`}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          data-testid="textarea-content"
        />
        
        {/* Focus mode toggle */}
        <button 
          className="absolute top-3 right-3 text-ios-gray hover:text-ios-dark transition-colors"
          onClick={() => setIsFocusMode(!isFocusMode)}
          data-testid="button-focus-mode"
        >
          <i className={`fas ${isFocusMode ? 'fa-compress-arrows-alt' : 'fa-expand-arrows-alt'}`}></i>
        </button>
      </div>

      {/* Entry Actions */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-ios-gray">
            <i className="fas fa-clock mr-1"></i>
            {lastSaved ? (
              <>Last saved: {formatLastSaved(lastSaved)}</>
            ) : (
              "Not saved yet"
            )}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            className="text-ios-gray hover:text-red-500 transition-colors"
            onClick={handleDelete}
            disabled={deleteEntryMutation.isPending || !entry}
            data-testid="button-delete"
          >
            <i className="fas fa-trash-alt"></i>
          </button>
          <button 
            className="text-ios-gray hover:text-ios-blue transition-colors"
            onClick={handleExport}
            disabled={!content.trim()}
            data-testid="button-export"
          >
            <i className="fas fa-download"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
