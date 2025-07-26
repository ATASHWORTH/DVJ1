import { virtues, getTodaysVirtue, getVirtueForDay } from "@/lib/virtues";

interface VirtueSelectorProps {
  selectedVirtue: string;
  onVirtueSelect: (virtue: string) => void;
  date?: string;
}

export default function VirtueSelector({ selectedVirtue, onVirtueSelect, date }: VirtueSelectorProps) {
  const currentDate = date ? new Date(date) : new Date();
  const todaysVirtue = getVirtueForDay(currentDate);
  const dayName = currentDate.toLocaleDateString('en-US', { weekday: 'long' });
  
  const getIconClass = (icon: string) => {
    return `fas fa-${icon}`;
  };

  const getIconColor = (virtue: string, color: string) => {
    return virtue === selectedVirtue ? { color } : {};
  };

  const isToday = date === new Date().toISOString().split('T')[0] || !date;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-ios-dark">
          {isToday ? "Today's" : `${dayName}'s`} Virtue
        </h2>
        <span className="text-sm text-ios-gray bg-ios-light-gray px-3 py-1 rounded-full">
          {todaysVirtue.category}
        </span>
      </div>
      
      {/* Today's assigned virtue - prominent display */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-l-4 border-ios-blue">
        <div className="flex items-center space-x-3 mb-2">
          <i 
            className={`${getIconClass(todaysVirtue.icon)} text-2xl`}
            style={{ color: todaysVirtue.color }}
          />
          <div>
            <h3 className="text-lg font-semibold text-ios-dark">{todaysVirtue.name}</h3>
            <p className="text-sm text-ios-gray">{todaysVirtue.category}</p>
          </div>
        </div>
        <p className="text-sm text-gray-700 italic">{todaysVirtue.description}</p>
      </div>

      {/* Option to select other virtues */}
      <div className="border-t border-gray-200 pt-4">
        <h3 className="text-sm font-medium text-ios-gray mb-3">Or choose a different virtue:</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {virtues.map((virtue) => (
            <button
              key={virtue.id}
              className={`virtue-tag text-xs ${selectedVirtue === virtue.id ? 'selected' : ''} ${virtue.id === todaysVirtue.id ? 'border-2' : ''}`}
              onClick={() => onVirtueSelect(virtue.id)}
              data-testid={`virtue-${virtue.id}`}
              style={virtue.id === todaysVirtue.id ? { borderColor: virtue.color } : {}}
            >
              <i 
                className={`${getIconClass(virtue.icon)} mr-1`}
                style={getIconColor(virtue.id, virtue.color)}
              />
              <span>{virtue.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
