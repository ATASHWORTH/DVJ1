export interface Virtue {
  id: string;
  name: string;
  icon: string;
  color: string;
  prompts: string[];
}

export const virtues: Virtue[] = [
  {
    id: "compassion",
    name: "Compassion",
    icon: "heart",
    color: "#007AFF",
    prompts: [
      "How did you show compassion to yourself or others today?",
      "What moments called for more understanding and empathy?",
      "How can you extend more kindness tomorrow?"
    ]
  },
  {
    id: "patience",
    name: "Patience",
    icon: "clock",
    color: "#34C759",
    prompts: [
      "When did you practice patience today?",
      "What situations tested your patience?",
      "How can you cultivate more patience in challenging moments?"
    ]
  },
  {
    id: "gratitude",
    name: "Gratitude",
    icon: "star",
    color: "#FF9500",
    prompts: [
      "What are you most grateful for today?",
      "How did expressing gratitude affect your day?",
      "What small blessings did you notice?"
    ]
  },
  {
    id: "courage",
    name: "Courage",
    icon: "shield-alt",
    color: "#EF4444",
    prompts: [
      "When did you act with courage today?",
      "What fears did you face or overcome?",
      "How can you be braver in tomorrow's challenges?"
    ]
  },
  {
    id: "wisdom",
    name: "Wisdom",
    icon: "lightbulb",
    color: "#EAB308",
    prompts: [
      "What wisdom did you gain today?",
      "How did you apply knowledge to make better decisions?",
      "What would you do differently with today's insights?"
    ]
  },
  {
    id: "justice",
    name: "Justice",
    icon: "balance-scale",
    color: "#8B5CF6",
    prompts: [
      "How did you stand up for what's right today?",
      "When did you treat others fairly?",
      "What injustices did you notice and how can you help?"
    ]
  },
  {
    id: "humility",
    name: "Humility",
    icon: "leaf",
    color: "#10B981",
    prompts: [
      "How did you practice humility today?",
      "What did you learn from others?",
      "When did you put others before yourself?"
    ]
  },
  {
    id: "temperance",
    name: "Temperance",
    icon: "yin-yang",
    color: "#6366F1",
    prompts: [
      "How did you practice self-control today?",
      "What temptations did you resist?",
      "How did you find balance in your choices?"
    ]
  }
];

export const getVirtueById = (id: string): Virtue | undefined => {
  return virtues.find(virtue => virtue.id === id);
};

export const getVirtueColor = (virtue: string): string => {
  const virtueObj = getVirtueById(virtue);
  return virtueObj?.color || "#007AFF";
};
