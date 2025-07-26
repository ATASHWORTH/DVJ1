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

interface JournalPrompts {
  [key: string]: string;
}

export default function JournalEditor({ selectedVirtue, entry, date }: JournalEditorProps) {
  const [content, setContent] = useState(entry?.content || "");
  const [wordCount, setWordCount] = useState(0);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [sessionType, setSessionType] = useState<'morning' | 'evening'>('morning');
  const [promptResponses, setPromptResponses] = useState<JournalPrompts>({});
  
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
    const allResponses = Object.values(promptResponses).join(' ');
    const words = allResponses.trim().split(/\s+/).filter(word => word.length > 0).length;
    setWordCount(allResponses.trim() === "" ? 0 : words);
  }, [promptResponses]);

  useEffect(() => {
    if (entry) {
      try {
        const parsedContent = JSON.parse(entry.content);
        if (parsedContent.prompts) {
          setPromptResponses(parsedContent.prompts);
          setSessionType(parsedContent.sessionType || 'morning');
        }
      } catch {
        // Legacy content format
        setContent(entry.content);
      }
      setLastSaved(entry.updatedAt ? new Date(entry.updatedAt) : null);
    } else {
      setPromptResponses({});
      setLastSaved(null);
    }
  }, [entry]);

  // Auto-save functionality
  useEffect(() => {
    const currentResponses = JSON.stringify(promptResponses);
    if (currentResponses !== '{}' && Object.values(promptResponses).some(response => response.trim())) {
      const timeoutId = setTimeout(() => {
        handleSave();
      }, 5000); // Longer delay for structured prompts

      return () => clearTimeout(timeoutId);
    }
  }, [promptResponses, selectedVirtue, sessionType]);

  const handleSave = () => {
    const structuredContent = {
      sessionType,
      virtue: selectedVirtue,
      prompts: promptResponses
    };
    
    const compiledContent = JSON.stringify(structuredContent, null, 2);
    const totalWordCount = Object.values(promptResponses).join(' ').split(/\s+/).filter(word => word.length > 0).length;
    
    if (totalWordCount === 0) return;
    
    saveEntryMutation.mutate({
      date,
      virtue: selectedVirtue,
      content: compiledContent,
      wordCount: totalWordCount.toString(),
    });
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this entry? This action cannot be undone.")) {
      deleteEntryMutation.mutate(date);
    }
  };

  const handleExport = () => {
    if (Object.values(promptResponses).every(response => !response.trim())) return;
    
    const exportData = {
      date,
      sessionType,
      virtue: selectedVirtue,
      prompts: promptResponses,
      wordCount: wordCount.toString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `journal-entry-${sessionType}-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const virtue = getVirtueById(selectedVirtue);
  const practices = virtue?.practices || [];
  const scriptures = virtue?.scriptures || [];

  const morningPrompts = [
    { id: 'presence', label: 'Invite God\'s presence into this reflection now. Be still and know that I am GOD', placeholder: 'Take a moment to center yourself...' },
    { id: 'sleep_quality', label: 'Sleep quality:', placeholder: 'How did you sleep?' },
    { id: 'physical_state', label: 'Physical state:', placeholder: 'How does your body feel?' },
    { id: 'emotional_tone', label: 'Emotional tone:', placeholder: 'What emotions are present?' },
    { id: 'distractions', label: 'Immediate distractions:', placeholder: 'What might pull your attention today?' },
    { id: 'virtue_focus', label: `Virtue focus for today (${virtue?.name || 'virtue'}):`, placeholder: `How will you practice ${virtue?.name.toLowerCase() || 'this virtue'} today?` },
    { id: 'scripture_reading', label: 'Scripture:', placeholder: 'What passage will guide you today?' },
    { id: 'intention_setting', label: 'Intention setting and plans:', placeholder: 'What are your intentions for today?' },
    { id: 'virtue_practice', label: `How will I live out today's virtue?`, placeholder: `Specific ways to practice ${virtue?.name.toLowerCase() || 'this virtue'}...` },
    { id: 'primary_goal', label: 'Primary goal:', placeholder: 'What is your main focus today?' },
    { id: 'relational_priority', label: 'Relational priority:', placeholder: 'Who will you prioritize in relationships?' },
    { id: 'act_of_service', label: 'Act of service:', placeholder: 'How will you serve others today?' },
    { id: 'time_to_protect', label: 'Time to protect:', placeholder: 'What time will you guard for important things?' },
    { id: 'addictions_note', label: 'Addictions:', placeholder: 'Any patterns to be mindful of today?' },
    { id: 'defects_of_character', label: 'Defects of character: what temptation is likely to pull me off-course today?', placeholder: 'What character defects might challenge you?' },
    { id: 'counter_prayer', label: 'Counter-prayer: Lord, I come to you today not as someone strong but as someone willing...', placeholder: 'Write your morning prayer...' },
    { id: 'scripture_reflection', label: 'Reflect on one of these passages: Psalm 51, Romans 6:6-14, Galatians 5:16-25, 2 Corinthians 12:9, Philippians 2:12-13', placeholder: 'Choose a passage and reflect...' },
    { id: 'prayer_of_offering', label: 'Prayer of offering:', placeholder: 'Offer your day to God...' }
  ];

  const eveningPrompts = [
    { id: 'presence_evening', label: 'Invite God\'s presence into this reflection now. Be still and know that I am GOD. Lord, help me to see clearly and to live honestly.', placeholder: 'Center yourself for reflection...' },
    { id: 'review_of_day', label: 'Review of the day (key actions/moments/choices):', placeholder: 'What were the significant moments of your day?' },
    { id: 'virtue_check', label: `Virtue check-in: Where did I live out ${virtue?.name || 'virtue'}?`, placeholder: `How did you practice ${virtue?.name.toLowerCase() || 'this virtue'} today?` },
    { id: 'virtue_failure', label: `Where did I fall short or act contrary to ${virtue?.name || 'virtue'}?`, placeholder: `Where did you struggle with ${virtue?.name.toLowerCase() || 'this virtue'}?` },
    { id: 'examen_gratitude', label: 'The Examen (Ignatian style): Gratitude - What am I thankful for today?', placeholder: 'List what you are grateful for...' },
    { id: 'examen_consolation', label: 'Consolation - Where did I feel most alive in God\'s will?', placeholder: 'When did you feel most connected to God?' },
    { id: 'examen_desolation', label: 'Desolation - When did I feel spiritually dull, anxious, or resistant?', placeholder: 'When did you feel distant from God?' },
    { id: 'examen_illumination', label: 'Illumination - What is God showing me about myself today?', placeholder: 'What insights did God reveal?' },
    { id: 'examen_response', label: 'Response - How do I respond to this insight? (short prayer, intention, or thought)', placeholder: 'How will you respond to God\'s guidance?' },
    { id: 'confession_intention', label: 'Confession & Intention: What do I need to confess or repent of today?', placeholder: 'What do you need to confess?' },
    { id: 'tomorrow_growth', label: 'What is one step I can take tomorrow to grow in virtue?', placeholder: 'How will you grow tomorrow?' },
    { id: 'scripture_quote', label: 'Scripture or Quote: What line has stuck with you from any of the day\'s readings?', placeholder: 'What scripture or quote resonated with you?' },
    { id: 'closing_prayer', label: 'Closing prayer: Save us, O Lord, while waking, and guard us while sleeping, that awake we may watch with Christ and asleep may rest in peace. The Lord grant us a quiet night and a perfect death. Amen.', placeholder: 'Add your personal closing prayer...' }
  ];

  const currentPrompts = sessionType === 'morning' ? morningPrompts : eveningPrompts;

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
        <h2 className="text-xl font-semibold text-ios-dark">Virtue Journal</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-ios-gray" data-testid="word-count">
            {wordCount} words
          </span>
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

      {/* Session Type Selector */}
      <div className="flex justify-center mb-6">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              sessionType === 'morning' 
                ? 'bg-white text-ios-blue shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => setSessionType('morning')}
            data-testid="button-morning"
          >
            <i className="fas fa-sun mr-2"></i>
            Morning Journal
          </button>
          <button
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              sessionType === 'evening' 
                ? 'bg-white text-ios-blue shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => setSessionType('evening')}
            data-testid="button-evening"
          >
            <i className="fas fa-moon mr-2"></i>
            Evening Journal
          </button>
        </div>
      </div>

      {/* Structured Journal Prompts */}
      <div className="space-y-4 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {sessionType === 'morning' ? 'Morning' : 'Evening'} Journal - {new Date(date).toLocaleDateString()}
        </h3>
        
        {currentPrompts.map((prompt, index) => (
          <div key={prompt.id} className="bg-gray-50 rounded-lg p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {prompt.label}
            </label>
            <textarea
              className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-ios-blue focus:border-transparent transition-all duration-200 placeholder-gray-400"
              placeholder={prompt.placeholder}
              value={promptResponses[prompt.id] || ''}
              onChange={(e) => setPromptResponses(prev => ({ ...prev, [prompt.id]: e.target.value }))}
              rows={prompt.id === 'counter_prayer' || prompt.id === 'scripture_reflection' || prompt.id === 'closing_prayer' ? 4 : 2}
              data-testid={`textarea-${prompt.id}`}
            />
          </div>
        ))}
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
            className="text-ios-blue text-sm hover:text-blue-700 transition-colors"
            onClick={handleSave}
            disabled={saveEntryMutation.isPending || Object.values(promptResponses).every(response => !response.trim())}
            data-testid="button-save"
          >
            <i className="fas fa-save mr-1"></i>
            {saveEntryMutation.isPending ? "Saving..." : "Save"}
          </button>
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
            disabled={Object.values(promptResponses).every(response => !response.trim())}
            data-testid="button-export"
          >
            <i className="fas fa-download"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
