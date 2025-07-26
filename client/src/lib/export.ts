import { JournalEntry } from "@shared/schema";

export const exportToPDF = async (entries: JournalEntry[]) => {
  // For a real implementation, you would use a library like jsPDF
  // For now, we'll create a simple text export and suggest PDF conversion
  const content = entries.map(entry => {
    const date = new Date(entry.date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    return `${date}\nVirtue: ${entry.virtue}\n\n${entry.content}\n\n---\n\n`;
  }).join('');

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `virtue-journal-${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const exportToJSON = (entries: JournalEntry[]) => {
  const exportData = {
    exportDate: new Date().toISOString(),
    totalEntries: entries.length,
    entries: entries.map(entry => ({
      date: entry.date,
      virtue: entry.virtue,
      content: entry.content,
      wordCount: entry.wordCount,
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt
    }))
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `virtue-journal-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
