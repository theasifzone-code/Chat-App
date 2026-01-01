import React from 'react';

const Chat = ({ message }) => {
  return (
    <div className="h-[500px] w-full p-4">
      <div className="flex flex-col justify-end h-full overflow-y-auto space-y-4 px-4">
        {[...message].reverse().map((msg, index) => (
          <div key={index} className="flex justify-start">
            <div className="flex gap-x-2 items-end max-w-[80%] md:max-w-[70%] px-4 py-2 rounded-xl rounded-bl-none shadow-sm bg-green-500 text-white">
              <p className="text-sm md:text-base leading-relaxed">
                {msg}
              </p>
              <span className="text-[10px] opacity-80 whitespace-nowrap mb-0.5">
                12:00
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chat;
