// mockData.js

// Fake sessions list
exports.sessions = [
  { id: "session-1", title: "First Conversation" },
  { id: "session-2", title: "Budget Analysis" },
  { id: "session-3", title: "Sales Report" },
];

// Fake conversation history for each session
exports.sessionHistory = {
  "session-1": [
    {
      question: "What is AI?",
      answer: "Artificial Intelligence is the simulation of human intelligence in machines.",
      table: [
        { Feature: "AI Type", Description: "Narrow AI" },
        { Feature: "Use Case", Description: "Chatbots" }
      ]
    }
  ],

  "session-2": [
    {
      question: "Show me budget details",
      answer: "Here is the mock budget table.",
      table: [
        { Category: "Marketing", Amount: "$5000" },
        { Category: "Development", Amount: "$12000" }
      ]
    }
  ],

  "session-3": []
};

// Create a new chat (random session id)
exports.generateSessionId = () => {
  return "session-" + Math.floor(Math.random() * 1000000);
};

// Fake answer generator for POST /api/chat
exports.generateAnswer = (question) => {
  return {
    answer:
      "This is a sample response for your question: \"" + question + "\".",
    table: [
      { Column: "Name", Value: "Sample 1" },
      { Column: "Category", Value: "Demo" }
    ]
  };
};
