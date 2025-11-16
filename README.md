Frontend + Backend Assignment
Tech Stack: React, Javascript, TailwindCSS, Node.js (Express)

Objective
Build a simplified ChatGPT-style application. The application should have a responsive frontend and a Node.js backend that serves mock data through APIs (no database required).

Requirements
Frontend (React, JavaScript, TailwindCSS)
1.Landing Page
oA “New Chat” screen where the user can start a new chat.
2.Left Side Panel
oDisplays:
All sessions
"New Chat" option
User info
oPanel should be collapsible.
3.Chat Interface
oAfter the user asks a new question:
Fetch dummy data (from backend API).
Display answer in Table View (Structured Tabular Data) along with some descriptions
4.Answer Feedback
oEach answer should have:
Like 👍
Dislike 👎
5.Dark/Light Theme
oToggle option on the top bar.
oEntire application (background, font, colors, etc.) should switch themes.

Session Management (Bonus Points)
6.Session-based Chat
oWhen a new chat starts → generate a new session.
oSession ID should be attached to the URL.
oAll subsequent questions should belong to the same session.
7.Session History
oLeft panel should list:
Session IDs or Titles (if you can generate titles, show them).
oOn clicking a session:
Load complete conversation history into the main panel.

Backend (Node.js, Express)
1.Mock Data
oCreate dummy JSON data to serve via APIs.
oData should support both:
Tabular display
2.APIs
oStart new chat → Returns new session ID.
oAsk question in a session → Returns dummy table + information.
oFetch sessions → Returns list of sessions with IDs/titles.
oFetch session history → Returns full chat history for a session.
⚠️ No database required — serve data directly from mock JSON files.


General Requirements
Application must be responsive across mobile, and desktop.
Code should be clean, modular, and well-structured.
Refer to the layouts of the applications available (Chatgpt, Perplexity, etc ). Make sure to cover all the functionalities listed above.
Follow best practices for:
oReact + JavaScript
oTailwindCSS for styling
oNode.js Express APIs

✅ Deliverables
Frontend code (React + JavaScript + TailwindCSS).
Backend code (Node.js Express with mock JSON APIs).
Instructions to run both frontend and backend locally.
Deploy code on GitHub and share the link to the public repository.
