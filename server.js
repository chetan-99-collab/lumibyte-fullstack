// server.js

const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

const { sessions, sessionHistory, generateSessionId, generateAnswer } = require("./mockData");

app.use(cors());
app.use(express.json());

// ---------------------------
// GET: All sessions
// ---------------------------
app.get("/api/sessions", (req, res) => {
  res.json(sessions);
});

// ---------------------------
// GET: Create new chat session
// ---------------------------
app.get("/api/new-chat", (req, res) => {
  const newId = generateSessionId();

  sessions.push({ id: newId, title: "New Chat" });
  sessionHistory[newId] = [];

  res.json({ sessionId: newId });
});

// ---------------------------
// GET: Get a session's full chat history
// ---------------------------
app.get("/api/session/:id", (req, res) => {
  const { id } = req.params;
  res.json(sessionHistory[id] || []);
});

// ---------------------------
// POST: Ask question in a specific session
// ---------------------------
app.post("/api/chat/:id", (req, res) => {
  const { id } = req.params;
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  const response = generateAnswer(question);

  // Save to history
  sessionHistory[id].push({
    question,
    answer: response.answer,
    table: response.table,
  });

  res.json(response);
});

// ---------------------------
// Start Server
// ---------------------------
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
