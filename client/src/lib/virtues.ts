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
  scriptureTexts: string[];
  philosophicalQuotes: string[];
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
    ],
    scriptureTexts: [
      "A fool despiseth his father's instruction: but he that regardeth reproof is prudent. (Proverbs 15:5)",
      "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him. (James 1:5)",
      "Therefore whosoever heareth these sayings of mine, and doeth them, I will liken him unto a wise man, which built his house upon a rock. (Matthew 7:24)",
      "For which of you, intending to build a tower, sitteth not down first, and counteth the cost, whether he have sufficient to finish it? (Luke 14:28)",
      "Give therefore thy servant an understanding heart to judge thy people, that I may discern between good and bad. (1 Kings 3:9)"
    ],
    philosophicalQuotes: [
      "It is thought to be the mark of a man of practical wisdom to be able to deliberate well about what is good and expedient for himself. — Aristotle, Nicomachean Ethics",
      "Prudence is love distinguishing with sagacity between what hinders it and what helps it. — Augustine, On the Morals of the Catholic Church",
      "My notion is, that our State being perfect will contain all the four virtues—wisdom, courage, temperance, justice. — Plato, The Republic",
      "Prudence is wisdom concerning human affairs, right reason with respect to action. — Thomas Aquinas, Summa Theologica"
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
    ],
    scriptureTexts: [
      "He hath shewed thee, O man, what is good; and what doth the Lord require of thee, but to do justly, and to love mercy, and to walk humbly with thy God? (Micah 6:8)",
      "Learn to do well; seek judgment, relieve the oppressed, judge the fatherless, plead for the widow. (Isaiah 1:17)",
      "To do justice and judgment is more acceptable to the Lord than sacrifice. (Proverbs 21:3)",
      "Woe unto you, scribes and Pharisees, hypocrites! for ye pay tithe of mint and anise and cummin, and have omitted the weightier matters of the law, judgment, mercy, and faith. (Matthew 23:23)"
    ],
    philosophicalQuotes: [
      "Justice is the will's stable disposition to give to each individual what is due to him. — Thomas Aquinas, Summa Theologica",
      "Justice is love serving only the loved object, and therefore ruling rightly. — Augustine, On the Morals of the Catholic Church",
      "Justice is found in the ordering or controlling of certain pleasures or desires; the just man is said to be master of himself. — Plato, The Republic",
      "Justice exists when there is no need to fear others, which is the case only when we live in a society based on shared rules and customs. — Aristotle, Nicomachean Ethics"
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
    ],
    scriptureTexts: [
      "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the Lord thy God is with thee whithersoever thou goest. (Joshua 1:9)",
      "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind. (2 Timothy 1:7)",
      "The Lord is my light and my salvation; whom shall I fear? the Lord is the strength of my life; of whom shall I be afraid? (Psalm 27:1)",
      "But Peter and John answered and said unto them, Whether it be right in the sight of God to hearken unto you more than unto God, judge ye. (Acts 4:19)"
    ],
    philosophicalQuotes: [
      "Fortitude is the strength of the irascible appetite in pursuing what is in accord with reason. — Thomas Aquinas, Summa Theologica",
      "Fortitude is love readily bearing all things for the sake of the loved object. — Augustine, On the Morals of the Catholic Church",
      "Courage is not the absence of fear, but action in spite of it. — Aristotle, Nicomachean Ethics",
      "Courage is knowing what not to fear. — Plato, The Republic"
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
    ],
    scriptureTexts: [
      "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law. (Galatians 5:22-23)",
      "And every man that striveth for the mastery is temperate in all things. Now they do it to obtain a corruptible crown; but we an incorruptible. (1 Corinthians 9:25)",
      "He that hath no rule over his own spirit is like a city that is broken down, and without walls. (Proverbs 25:28)",
      "For the grace of God that bringeth salvation hath appeared to all men, Teaching us that, denying ungodliness and worldly lusts, we should live soberly, righteously, and godly, in this present world. (Titus 2:11-12)"
    ],
    philosophicalQuotes: [
      "Temperance is the moderation of the concupiscible appetite with respect to its desires that conflict with reason. — Thomas Aquinas, Summa Theologica",
      "Temperance is love keeping itself entire and incorrupt for God. — Augustine, On the Morals of the Catholic Church",
      "Temperance is found in the ordering or controlling of certain pleasures or desires; the temperate man is said to be master of himself. — Plato, The Republic",
      "Temperance is that virtue whereby we are able to overcome our desires and appetites, bringing them into conformity with reason. — Aristotle, Nicomachean Ethics"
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
    ],
    scriptureTexts: [
      "Now faith is the substance of things hoped for, the evidence of things not seen. (Hebrews 11:1)",
      "So then faith cometh by hearing, and hearing by the word of God. (Romans 10:17)",
      "For we walk by faith, not by sight. (2 Corinthians 5:7)",
      "And straightway the father of the child cried out, and said with tears, Lord, I believe; help thou mine unbelief. (Mark 9:24)",
      "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God. (Ephesians 2:8)"
    ],
    philosophicalQuotes: [
      "Faith is the intellectual disposition to assent to what is not apparent. — Thomas Aquinas, Summa Theologica",
      "In the name of the Lord, it is best to have faith and not to doubt. — Tertullian",
      "You can judge the quality of their faith from the way they behave. Discipline is an index to doctrine. — Tertullian",
      "Faith, hope, and charity, these three theological virtues directing us to God are above man's nature. — Augustine, Enchiridion"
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
    ],
    scriptureTexts: [
      "And not only so, but we glory in tribulations also: knowing that tribulation worketh patience; And patience, experience; and experience, hope: And hope maketh not ashamed; because the love of God is shed abroad in our hearts by the Holy Ghost which is given unto us. (Romans 5:3-5)",
      "Which hope we have as an anchor of the soul, both sure and stedfast, and which entereth into that within the veil. (Hebrews 6:19)",
      "For I know the thoughts that I think toward you, saith the Lord, thoughts of peace, and not of evil, to give you an expected end. (Jeremiah 29:11)",
      "Blessed be the God and Father of our Lord Jesus Christ, which according to his abundant mercy hath begotten us again unto a lively hope by the resurrection of Jesus Christ from the dead. (1 Peter 1:3)"
    ],
    philosophicalQuotes: [
      "Hope is the will's dispositional confidence in achieving a good that is difficult to obtain. — Thomas Aquinas, Summa Theologica",
      "The resurrection of the dead is the hope of Christians. — Tertullian",
      "Hope is patience with the lamp lit. — Tertullian",
      "In these two we have the three theological virtues working together: faith believes; hope and love pray. — Augustine, Enchiridion"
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
    ],
    scriptureTexts: [
      "And now abideth faith, hope, charity, these three; but the greatest of these is charity. (1 Corinthians 13:13)",
      "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up. (1 Corinthians 13:4)",
      "Greater love hath no man than this, that a man lay down his life for his friends. (John 15:13)",
      "Jesus said unto him, Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind. This is the first and great commandment. And the second is like unto it, Thou shalt love thy neighbour as thyself. (Matthew 22:37-39)",
      "Hereby perceive we the love of God, because he laid down his life for us: and we ought to lay down our lives for the brethren. (1 John 3:16)"
    ],
    philosophicalQuotes: [
      "Charity is the will's disposition for perfect love. — Thomas Aquinas, Summa Theologica",
      "How beautiful, then, the marriage of two Christians, two who are one in home, one in desire, one in the way of life they follow, one in the religion they practice. — Tertullian",
      "Look... how they love one another (for they themselves hate one another); and how they are ready to die for each other. — Tertullian (quoting pagans about Christians)",
      "I should have no hesitation in defining them: that temperance is love giving itself entirely to that which is loved; fortitude is love readily bearing all things for the sake of the loved object; justice is love serving only the loved object; prudence is love distinguishing with sagacity between what hinders it and what helps it. — Augustine, On the Morals of the Catholic Church"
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
