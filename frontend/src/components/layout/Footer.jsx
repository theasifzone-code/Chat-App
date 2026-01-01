import React, { useState } from 'react';
import { Paperclip,SendHorizontal  } from 'lucide-react';
const Footer = ({ message, setMessage }) => {
    const [text, setText] = useState("");
    const handleChage = (e) => {
        setText(e.target.value);
    }
    const handleSend = () => {
        setMessage([text, ...message])
        setText("")
    }
    return (
        <div className="bg-white  px-4 py-3 flex items-center gap-3 sm:gap-4">
            <label htmlFor='fileUpload' className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer" aria-label="Attach File" title="upload file">
                <input type="file" id="fileUpload" className='hidden' />
                <Paperclip size={20} />
            </label>
            <div className="flex-1">
                <input type="text" value={text} onChange={handleChage} onKeyDown={(e) => e.key === "Enter" && handleSend()} placeholder="Type your message..." className="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition" />
            </div>
            <button onClick={handleSend} className="bg-green-500 cursor-pointer text-white px-4 py-3 rounded-2xl hover:bg-green-600 transition text-sm sm:text-base">
                <SendHorizontal size={20}/>
            </button>
        </div>
    );
};

export default Footer;
