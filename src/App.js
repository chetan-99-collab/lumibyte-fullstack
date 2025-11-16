import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <div className="flex-1">
          <div className="p-4 flex justify-end">
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>

          <Routes>
            <Route path="/chat/:sessionId" element={<ChatWindow />} />
            <Route
              path="/"
              element={
                <div className="flex items-center justify-center h-screen text-center dark:text-white">
                  <div>
                    <h1 className="text-3xl font-semibold">Start a New Chat</h1>
                    <p className="mt-2 text-gray-500 dark:text-gray-300">
                      Use the sidebar to begin a conversation.
                    </p>
                  </div>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
