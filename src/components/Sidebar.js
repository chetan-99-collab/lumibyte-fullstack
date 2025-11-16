import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/sessions")
      .then((res) => res.json())
      .then((data) => setSessions(data));
  }, []);

  const startNewChat = async () => {
    const res = await fetch("http://localhost:5000/api/new-chat");
    const data = await res.json();
    navigate(`/chat/${data.sessionId}`);
  };

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-16"
      } bg-gray-900 text-white h-screen transition-all duration-300 p-4 flex flex-col`}
    >
      <button
        onClick={toggleSidebar}
        className="bg-gray-700 p-2 rounded mb-4 text-sm"
      >
        {isOpen ? "Close" : "Open"}
      </button>

      <button
        onClick={startNewChat}
        className="bg-green-600 hover:bg-green-700 p-2 rounded mb-4 w-full"
      >
        + New Chat
      </button>

      <h2 className="text-sm font-semibold mb-2">Sessions</h2>

      <div className="flex flex-col space-y-2 overflow-y-auto">
        {sessions.map((s) => (
          <Link
            key={s.id}
            to={`/chat/${s.id}`}
            className="bg-gray-800 p-2 rounded hover:bg-gray-700"
          >
            {isOpen ? s.title : "💬"}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
