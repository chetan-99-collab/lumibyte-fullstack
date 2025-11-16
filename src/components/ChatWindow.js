import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";
import AnswerFeedback from "./AnswerFeedback";

const ChatWindow = () => {
  const { sessionId } = useParams();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/${sessionId}`)
      .then((res) => res.json())
      .then((data) => setHistory(data));
  }, [sessionId]);

  const sendMessage = async (question) => {
    const res = await fetch(`http://localhost:5000/api/chat/${sessionId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();
    setHistory((prev) => [...prev, { question, ...data }]);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-800 p-6">
      <div className="flex-1 overflow-y-auto space-y-6">
        {history.map((msg, index) => (
          <div key={index} className="bg-white dark:bg-gray-900 p-4 rounded shadow">
            <p className="font-semibold text-gray-900 dark:text-white">
              You: {msg.question}
            </p>

            <p className="mt-2 text-gray-700 dark:text-gray-300">
              {msg.answer}
            </p>

            <TableResponse data={msg.table} />

            <AnswerFeedback />
          </div>
        ))}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
};

export default ChatWindow;
