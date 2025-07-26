import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { JournalEntry } from "@shared/schema";
import { virtues } from "@/lib/virtues";

interface SearchViewProps {
  onEntrySelect?: (date: string) => void;
}

export default function SearchView({ onEntrySelect }: SearchViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredResults, setFilteredResults] = useState<JournalEntry[]>([]);

  const { data: allEntries = [] } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal-entries"],
  });

  useEffect(() => {
    let results = allEntries;

    // Apply search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(entry => 
        entry.content.toLowerCase().includes(query) ||
        entry.virtue.toLowerCase().includes(query)
      );
    }

    // Apply virtue filter
    if (activeFilter !== "all" && !activeFilter.startsWith("last-")) {
      results = results.filter(entry => entry.virtue === activeFilter);
    }

    // Apply date range filters
    if (activeFilter === "last-week") {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const weekAgoString = weekAgo.toISOString().split('T')[0];
      results = results.filter(entry => entry.date >= weekAgoString);
    } else if (activeFilter === "last-month") {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      const monthAgoString = monthAgo.toISOString().split('T')[0];
      results = results.filter(entry => entry.date >= monthAgoString);
    }

    setFilteredResults(results);
  }, [searchQuery, activeFilter, allEntries]);

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
  };

  const handleEntryClick = (entry: JournalEntry) => {
    if (onEntrySelect) {
      onEntrySelect(entry.date);
    }
  };

  const highlightSearchTerm = (text: string, query: string) => {
    if (!query.trim()) return text;

    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const filterOptions = [
    { id: "all", label: "All" },
    ...virtues.map(virtue => ({ id: virtue.id, label: virtue.name })),
    { id: "last-week", label: "Last Week" },
    { id: "last-month", label: "Last Month" }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold mb-4 text-ios-dark">Search Your Reflections</h2>
        
        {/* Search Input */}
        <div className="relative mb-4">
          <input 
            type="text" 
            placeholder="Search entries, virtues, or thoughts..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ios-blue focus:border-transparent transition-all duration-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search"
          />
          <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-ios-gray"></i>
        </div>

        {/* Search Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filterOptions.map((option) => (
            <button
              key={option.id}
              className={`filter-tag ${activeFilter === option.id ? 'active' : ''}`}
              onClick={() => handleFilterClick(option.id)}
              data-testid={`filter-${option.id}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Results */}
      <div className="space-y-4">
        {filteredResults.length > 0 ? (
          filteredResults.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
              onClick={() => handleEntryClick(entry)}
              data-testid={`search-result-${entry.date}`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-ios-gray">
                    {formatDate(entry.date)}
                  </span>
                  <span className="virtue-tag">
                    <i className="fas fa-heart mr-1 text-ios-blue"></i>
                    {entry.virtue}
                  </span>
                </div>
                <span className="text-sm text-ios-gray">{entry.wordCount} words</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {highlightSearchTerm(
                  entry.content.length > 200 
                    ? `${entry.content.substring(0, 200)}...`
                    : entry.content,
                  searchQuery
                )}
              </p>
            </div>
          ))
        ) : (
          /* No Results State */
          <div className="text-center py-12" data-testid="no-results">
            <i className="fas fa-search text-4xl text-ios-gray mb-4"></i>
            <h3 className="text-lg font-medium text-ios-dark mb-2">No entries found</h3>
            <p className="text-ios-gray">
              {searchQuery.trim() 
                ? "Try adjusting your search terms or filters"
                : "Start writing journal entries to see them here"
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
