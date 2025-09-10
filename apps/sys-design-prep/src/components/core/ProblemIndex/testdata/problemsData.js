// Sample problem data
export const problemOfTheDayData = {
  lld: {
    title: "Design a Parking Lot System",
    difficulty: "Medium",
    description: "Design a parking lot system that can handle different vehicle types and payment methods.",
  },
  hld: {
    title: "Design Instagram",
    difficulty: "Hard",
    description: "Design a photo-sharing social media platform like Instagram with feed generation and real-time features.",
  }
};

export const problemsData = [
  {
    id: 1,
    title: "Design a URL Shortener (TinyURL)",
    type: "HLD",
    difficulty: "Medium",
    solved: true,
  },
  {
    id: 2,
    title: "Design a Chess Game",
    type: "LLD",
    difficulty: "Medium",
    solved: false,
  },
  {
    id: 3,
    title: "Design Netflix",
    type: "HLD",
    difficulty: "Hard",
    solved: true,
  },
  {
    id: 4,
    title: "Design an Elevator System",
    type: "LLD",
    difficulty: "Hard",
    solved: false,
  },
  {
    id: 5,
    title: "Design WhatsApp",
    type: "HLD",
    difficulty: "Hard",
    solved: false,
  },
  {
    id: 6,
    title: "Design a Library Management System",
    type: "LLD",
    difficulty: "Easy",
    solved: true,
  },
  {
    id: 7,
    title: "Design Twitter",
    type: "HLD",
    difficulty: "Hard",
    solved: false,
  },
  {
    id: 8,
    title: "Design a Vending Machine",
    type: "LLD",
    difficulty: "Medium",
    solved: false,
  },
  {
    id: 9,
    title: "Design YouTube",
    type: "HLD",
    difficulty: "Hard",
    solved: false,
  },
  {
    id: 10,
    title: "Design a Traffic Light System",
    type: "LLD",
    difficulty: "Medium",
    solved: true,
  },
  // Add more problems as needed...
  ...Array.from({ length: 46 }, (_, i) => ({
    id: i + 11,
    title: `Design System ${i + 11}`,
    type: i % 2 === 0 ? 'HLD' : 'LLD',
    difficulty: ['Easy', 'Medium', 'Hard'][i % 3],
    solved: Math.random() > 0.7,
  }))
];

// Initial solved dates for demo
export const initialDailySolved = {
  lld: new Set(['2025-08-25', '2025-08-27', '2025-08-28']),
  hld: new Set(['2025-08-24', '2025-08-26', '2025-08-28'])
};

export const initialSolvedProblems = new Set([1, 3, 6, 10]);