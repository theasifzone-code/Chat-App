import React from 'react';

const Chat = () => {
  // Mock data for styling demonstration
  const messages = [
    { id: 1, text: "Hey! How's the project going?", sender: "other", time: "10:00 AM" },
    { id: 2, text: "It's going well! I'm just finishing up the sidebar design.", sender: "me", time: "10:02 AM" },
    { id: 3, text: "That sounds great. Can you share the latest preview?", sender: "other", time: "10:05 AM" },
    { id: 4, text: "Sure! I'll send the screenshot in a minute.", sender: "me", time: "10:06 AM" },
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] md:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm ${msg.sender === 'me' ? 'bg-green-600 text-white rounded-tr-none' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'}`}>
              <p className="text-sm md:text-base leading-relaxed">
                {msg.text}
              </p>
              <span className={`text-[10px] mt-1 block opacity-70 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`} >
                {msg.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chat;