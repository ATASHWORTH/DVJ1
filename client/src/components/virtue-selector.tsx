import { virtues } from "@/lib/virtues";

interface VirtueSelectorProps {
  selectedVirtue: string;
  onVirtueSelect: (virtue: string) => void;
}

export default function VirtueSelector({ selectedVirtue, onVirtueSelect }: VirtueSelectorProps) {
  const getIconClass = (icon: string) => {
    return `fas fa-${icon}`;
  };

  const getIconColor = (virtue: string, color: string) => {
    return virtue === selectedVirtue ? { color } : {};
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-ios-dark">Today's Focus Virtue</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {virtues.map((virtue) => (
          <button
            key={virtue.id}
            className={`virtue-tag ${selectedVirtue === virtue.id ? 'selected' : ''}`}
            onClick={() => onVirtueSelect(virtue.id)}
            data-testid={`virtue-${virtue.id}`}
          >
            <i 
              className={`${getIconClass(virtue.icon)} mr-2`}
              style={getIconColor(virtue.id, virtue.color)}
            />
            <span>{virtue.name}</span>
          </button>
        ))}
      </div>
      <p className="text-sm text-ios-gray">
        Select a virtue to focus on today. This will guide your reflection prompts.
      </p>
    </div>
  );
}
