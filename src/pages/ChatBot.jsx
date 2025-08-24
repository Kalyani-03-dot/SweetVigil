import React, { useState } from "react";
import axios from "axios";
import { FiMessageCircle, FiX } from "react-icons/fi";

const ChatBot = () => {
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm your SweetVigil Assistant. How can I help?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleChat = () => setShow(!show);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8080/api/chat", {
        model: "gpt-3.5-turbo",
        messages: newMessages
      });
      const reply = res.data.choices[0].message;
      setMessages([...newMessages, reply]);
    } catch (error) {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Something went wrong. Try again later." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {show ? (
        <div className="bg-white border border-purple-400 w-80 h-[400px] flex flex-col rounded-lg shadow-lg">
          <div className="bg-purple-700 text-white p-3 flex justify-between items-center rounded-t-lg">
            <span>SweetVigil Assistant</span>
            <button onClick={toggleChat}><FiX /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 rounded-md ${
                  msg.role === "user" ? "bg-purple-100 text-right" : "bg-gray-200 text-left"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && <p className="text-gray-400 text-xs">Typing...</p>}
          </div>
          <div className="p-2 border-t">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="w-full p-2 border rounded-md"
            />
          </div>
        </div>
      ) : (
        <button
          onClick={toggleChat}
          className="bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700"
        >
          <FiMessageCircle size={24} />
        </button>
      )}
    </div>
  );
};

export default ChatBot;
