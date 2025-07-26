import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import VirtueSelector from "@/components/virtue-selector";
import JournalEditor from "@/components/journal-editor";
import CalendarView from "@/components/calendar-view";
import SearchView from "@/components/search-view";
import SettingsView from "@/components/settings-view";
import { JournalEntry } from "@shared/schema";
import { getTodaysVirtue, getVirtueForDay } from "@/lib/virtues";

export default function Home() {
  const [currentView, setCurrentView] = useState("today");
  const [selectedVirtue, setSelectedVirtue] = useState(() => getTodaysVirtue().id);
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);

  const { data: allEntries = [] } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  const { data: todayEntry } = useQuery<JournalEntry>({
    queryKey: ["/api/journal-entries", currentDate],
    enabled: !!currentDate,
  });

  // Update selected virtue based on current date or existing entry
  useEffect(() => {
    if (todayEntry && todayEntry.virtue) {
      setSelectedVirtue(todayEntry.virtue);
    } else {
      // Set virtue based on the day of the week for the current date
      const virtueForDate = getVirtueForDay(new Date(currentDate));
      setSelectedVirtue(virtueForDate.id);
    }
  }, [todayEntry, currentDate]);

  const handleDateSelect = (date: string) => {
    setCurrentDate(date);
    setCurrentView("today");
  };

  const getTodayStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const sortedEntries = [...allEntries].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    // Calculate streak
    let streak = 0;
    let checkDate = new Date();
    for (let i = 0; i < sortedEntries.length; i++) {
      const entryDate = checkDate.toISOString().split('T')[0];
      const hasEntry = sortedEntries.some(entry => entry.date === entryDate);
      
      if (hasEntry) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Find most practiced virtue
    const virtueCount: Record<string, number> = {};
    allEntries.forEach(entry => {
      virtueCount[entry.virtue] = (virtueCount[entry.virtue] || 0) + 1;
    });
    
    const favoriteVirtue = Object.entries(virtueCount).sort(([, a], [, b]) => b - a)[0]?.[0] || "None";

    return {
      currentStreak: streak,
      totalEntries: allEntries.length,
      favoriteVirtue: favoriteVirtue.charAt(0).toUpperCase() + favoriteVirtue.slice(1)
    };
  };

  const stats = getTodayStats();

  const renderCurrentView = () => {
    switch (currentView) {
      case "calendar":
        return <CalendarView onDateSelect={handleDateSelect} />;
      case "search":
        return <SearchView onEntrySelect={handleDateSelect} />;
      case "settings":
        return <SettingsView />;
      default:
        return (
          <>
            <VirtueSelector 
              selectedVirtue={selectedVirtue}
              onVirtueSelect={setSelectedVirtue}
              date={currentDate}
            />
            <JournalEditor 
              selectedVirtue={selectedVirtue}
              entry={todayEntry}
              date={currentDate}
            />
            {/* Progress Tracking */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold mb-4 text-ios-dark">Your Journey</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-ios-blue" data-testid="stat-streak">
                    {stats.currentStreak}
                  </div>
                  <div className="text-sm text-ios-gray">Day Streak</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <div className="text-2xl font-bold text-ios-green" data-testid="stat-total">
                    {stats.totalEntries}
                  </div>
                  <div className="text-sm text-ios-gray">Total Entries</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <div className="text-2xl font-bold text-ios-orange" data-testid="stat-favorite">
                    {stats.favoriteVirtue}
                  </div>
                  <div className="text-sm text-ios-gray">Most Practiced</div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-ios-light-gray">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}
