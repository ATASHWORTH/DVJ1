export interface Virtue {
  id: string;
  name: string;
  icon: string;
  color: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  category: string;
  description: string;
  practices: string[];
  scriptures: string[];
}

export const virtues: Virtue[] = [
  {
    id: "prudence",
    name: "Prudence",
    icon: "lightbulb",
    color: "#007AFF",
    dayOfWeek: 1, // Monday
    category: "Cardinal Virtue",
    description: "Wisdom in action. Right reason applied to action. Discerns the good in every circumstance and chooses it.",
    practices: [
      "Pausing before I speak or act.",
      "Choosing the better use of my time.",
      "Asking God for wisdom in decisions."
    ],
    scriptures: [
      "Prov 15:5 • Jas 1:5 • Matt 7:24",
      "Luke 14:28 • Prov 14:8 • 1 Kings 3:9"
    ]
  },
  {
    id: "justice",
    name: "Justice",
    icon: "balance-scale",
    color: "#8B5CF6",
    dayOfWeek: 2, // Tuesday
    category: "Cardinal Virtue",
    description: "Giving each their due. Giving God and others what is rightfully owed in truth, respect, and responsibility.",
    practices: [
      "Speaking honestly, even when hard.",
      "Fulfilling my duties to others.",
      "Treating everyone with dignity."
    ],
    scriptures: [
      "Micah 6:8 • Isaiah 1:17 • Luke 10:25-37",
      "Prov 21:3 • Matt 23:23 • Amos 5:24"
    ]
  },
  {
    id: "fortitude",
    name: "Fortitude",
    icon: "shield",
    color: "#34C759",
    dayOfWeek: 3, // Wednesday
    category: "Cardinal Virtue",
    description: "Courage under pressure. Steadfastness in doing what is right despite fear, suffering, or fatigue.",
    practices: [
      "Finishing a hard or avoided task.",
      "Standing for truth when it's unpopular.",
      "Facing a fear with faith."
    ],
    scriptures: [
      "Josh 1:9 • 2 Tim 1:7 • Heb 12:1-3",
      "Psalm 27:1 • Acts 4:19-20 • Daniel 3"
    ]
  },
  {
    id: "temperance",
    name: "Temperance",
    icon: "yin-yang",
    color: "#6366F1",
    dayOfWeek: 4, // Thursday
    category: "Cardinal Virtue",
    description: "Ordered desires. Self-mastery over pleasures, bringing balance and freedom in body and spirit.",
    practices: [
      "Limiting food, drink, or media.",
      "Practicing restraint for a higher good.",
      "Making space for stillness and prayer."
    ],
    scriptures: [
      "Gal 5:22-23 • 1 Cor 9:25-27 • Titus 2:11-12",
      "Prov 25:28 • 2 Pet 1:5-6 • Rom 13:14"
    ]
  },
  {
    id: "faith",
    name: "Faith",
    icon: "star",
    color: "#FF9500",
    dayOfWeek: 5, // Friday
    category: "Theological Virtue",
    description: "Trust in God's truth. Belief in God and all He has revealed. Trusting His Word even when unseen.",
    practices: [
      "Obeying even without full understanding.",
      "Praying instead of worrying.",
      "Remembering His faithfulness."
    ],
    scriptures: [
      "Heb 11 • Rom 10:17 • 2 Cor 5:7",
      "Mk 9:24 • Eph 2:8-9 • Gen 15:6"
    ]
  },
  {
    id: "hope",
    name: "Hope",
    icon: "sun",
    color: "#F59E0B",
    dayOfWeek: 6, // Saturday
    category: "Theological Virtue",
    description: "Confidence in God's future. Desire for heaven and trust in Christ's promises, even amid suffering.",
    practices: [
      "Looking for God's hand in setbacks.",
      "Encouraging the discouraged.",
      "Lifting my eyes toward eternity."
    ],
    scriptures: [
      "Rom 5:3-5 • Heb 6:19 • Jer 29:11",
      "1 Pet 1:3-5 • Lam 3:21-24 • Rom 15:13"
    ]
  },
  {
    id: "charity",
    name: "Charity (Love)",
    icon: "heart",
    color: "#EF4444",
    dayOfWeek: 0, // Sunday
    category: "Theological Virtue",
    description: "Willing the good of the other. Loving God above all and neighbor as self. Selfless, sacrificial, generous love.",
    practices: [
      "Serving without expecting return.",
      "Forgiving and letting go of bitterness.",
      "Loving with patience and presence."
    ],
    scriptures: [
      "1 Cor 13 • John 15:13 • Matt 22:37-40",
      "1 John 3:16-18 • Rom 13:8-10 • Col 3:14"
    ]
  }
];

export const getVirtueById = (id: string): Virtue | undefined => {
  return virtues.find(virtue => virtue.id === id);
};

export const getVirtueForDay = (date: Date): Virtue => {
  const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const virtue = virtues.find(v => v.dayOfWeek === dayOfWeek);
  return virtue || virtues[0]; // fallback to first virtue if not found
};

export const getTodaysVirtue = (): Virtue => {
  return getVirtueForDay(new Date());
};

export const getVirtueColor = (virtue: string): string => {
  const virtueObj = getVirtueById(virtue);
  return virtueObj?.color || "#007AFF";
};
