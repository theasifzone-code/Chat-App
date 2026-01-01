import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Message from '../components/layout/Message';
import Navabar from '../components/layout/Navabar';
import Chat from '../components/layout/Chat';
import Footer from '../components/layout/Footer';

const Home = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [message, setMessage] = useState([]);
    const [header, setHeader] = useState("chats");
    const togglePanel = () => {
        setIsOpen(!isOpen);
    };
    return (
        <div className="flex h-screen w-full overflow-hidden bg-gray-50 text-gray-800">
            <aside className="w-16 border-r border-gray-200 bg-white z-30">
                <Sidebar handlePanel={togglePanel} isOpen={isOpen} header={header} setHeader={setHeader} />
            </aside>
            <div className={`transition-all duration-300 ease-in-out  bg-white ${isOpen ? 'w-80 opacity-100' : 'w-0 opacity-0 overflow-hidden border-none'}`}>
                <div className="w-80">
                    <Message isOpen={isOpen} header={header} />
                </div>
            </div>
            <main className="flex flex-col flex-1 min-w-0 bg-white  border-l border-gray-200">
                <header className="h-16 border-b border-gray-200 flex items-center px-4 bg-white z-10 w-full">
                    <Navabar />
                </header>
                <section className="flex-1 overflow-y-auto bg-gray-50">
                    <Chat message={message} />
                </section>
                <footer className="border-t border-gray-200 p-4 bg-white">
                    <Footer message={message} setMessage={setMessage} />
                </footer>
            </main>
        </div>
    );
};

export default Home;