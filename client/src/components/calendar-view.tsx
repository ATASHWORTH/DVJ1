import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { JournalEntry } from "@shared/schema";
import { getVirtueColor } from "@/lib/virtues";

interface CalendarViewProps {
  onDateSelect?: (date: string) => void;
}

export default function CalendarView({ onDateSelect }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  const { data: entries = [] } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add days from previous month
    const prevMonth = new Date(year, month, 0);
    const daysInPrevMonth = prevMonth.getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, daysInPrevMonth - i),
        isCurrentMonth: false,
      });
    }

    // Add days from current month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
      });
    }

    // Add days from next month to fill the grid
    const remainingDays = 42 - days.length; // 6 rows × 7 days
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
      });
    }

    return days;
  };

  const getEntryForDate = (date: Date): JournalEntry | undefined => {
    const dateString = date.toISOString().split('T')[0];
    return entries.find(entry => entry.date === dateString);
  };

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const formatDateForDisplay = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedEntry(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedEntry(null);
  };

  const handleDayClick = (date: Date, entry?: JournalEntry) => {
    if (entry) {
      setSelectedEntry(entry);
    } else {
      setSelectedEntry(null);
      if (onDateSelect) {
        onDateSelect(date.toISOString().split('T')[0]);
      }
    }
  };

  const handleEditEntry = () => {
    if (selectedEntry && onDateSelect) {
      onDateSelect(selectedEntry.date);
    }
  };

  const days = getDaysInMonth(currentDate);
  const monthYear = currentDate.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long' 
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-ios-dark">{monthYear}</h2>
          <div className="flex items-center space-x-2">
            <button 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={handlePreviousMonth}
              data-testid="button-prev-month"
            >
              <i className="fas fa-chevron-left text-ios-gray"></i>
            </button>
            <button 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={handleNextMonth}
              data-testid="button-next-month"
            >
              <i className="fas fa-chevron-right text-ios-gray"></i>
            </button>
          </div>
        </div>
        
        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-ios-gray p-2">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            const entry = getEntryForDate(day.date);
            const dayClasses = [
              'calendar-day',
              !day.isCurrentMonth && 'inactive',
              isToday(day.date) && 'today',
              entry && 'has-entry'
            ].filter(Boolean).join(' ');

            return (
              <div
                key={index}
                className={dayClasses}
                onClick={() => handleDayClick(day.date, entry)}
                data-testid={`calendar-day-${day.date.getDate()}`}
              >
                {day.date.getDate()}
                {entry && (
                  <div 
                    className="virtue-indicator"
                    style={{ backgroundColor: getVirtueColor(entry.virtue) }}
                    title={entry.virtue}
                  />
                )}
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <h4 className="text-sm font-medium text-ios-dark mb-3 text-center">Weekly Virtue Schedule</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-ios-gray">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#EF4444" }}></div>
              <span>Sun: Charity</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#007AFF" }}></div>
              <span>Mon: Prudence</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#8B5CF6" }}></div>
              <span>Tue: Justice</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#34C759" }}></div>
              <span>Wed: Fortitude</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#6366F1" }}></div>
              <span>Thu: Temperance</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#FF9500" }}></div>
              <span>Fri: Faith</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: "#F59E0B" }}></div>
              <span>Sat: Hope</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Entry Preview */}
      {selectedEntry && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6" data-testid="entry-preview">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-ios-dark">
              {formatDateForDisplay(new Date(selectedEntry.date))}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="virtue-tag selected">
                <i className="fas fa-heart mr-1 text-ios-blue"></i>
                {selectedEntry.virtue}
              </span>
              <button 
                className="text-ios-blue hover:text-blue-700 transition-colors"
                onClick={handleEditEntry}
                data-testid="button-edit-entry"
              >
                <i className="fas fa-edit"></i>
              </button>
            </div>
          </div>
          <div className="text-gray-700 leading-relaxed">
            {selectedEntry.content.length > 200 
              ? `${selectedEntry.content.substring(0, 200)}...`
              : selectedEntry.content
            }
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-ios-gray">
            <span>{selectedEntry.wordCount} words</span> • 
            <span> Written at {new Date(selectedEntry.createdAt || '').toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            })}</span>
          </div>
        </div>
      )}
    </div>
  );
}
