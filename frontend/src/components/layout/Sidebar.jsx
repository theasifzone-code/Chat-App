import { useContext } from "react";
import logo from "../../assets/Vector.png";
import { Globe, MessageCircleCode, MessageSquareText, Video, Music, CalendarRange, Settings, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { ApiContext } from "../../context/APiContext";

const Sidebar = ({ handlePanel, isOpen, header, setHeader }) => {
    const { userData } = useContext(ApiContext);
    // console.log("Sidebar userData:", userData);
    const iconBaseStyle = "p-2 rounded-xl transition-all duration-200 cursor-pointer ";
    const activeStyle = "text-white bg-green-600 shadow-lg shadow-green-200";
    const inactiveStyle = "text-green-600 hover:text-green-700";
    const handleClick = (id) => {
        setHeader(id);
    }

    return (
        <div className='h-full flex flex-col justify-between py-6 items-center'>
            {/* Top Section*/}
            <div className='flex flex-col items-center gap-y-6 w-full'>
                <div className="mb-2">
                    <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
                </div>
                <div onClick={() => handleClick("profile")} title="profile" className="relative"   >
                    {userData ? <img src={userData?.avatar} alt="profile" className='h-10 w-10 rounded-full border-2 border-white shadow-sm object-cover ring-2 ring-transparent hover:ring-green-400 transition-all cursor-pointer' /> :
                        <img src="https://i.pravatar.cc/150" alt="profile" className='h-10 w-10 rounded-full border-2 border-white shadow-sm object-cover ring-2 ring-transparent hover:ring-green-400 transition-all cursor-pointer' />
                    }
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
                <div className='border-t border-gray-200 w-8'></div>
                {/* Navigation Icons */}
                <nav className='flex flex-col gap-y-4'>
                    <div title='global' onClick={() => handleClick("global")} className={`${iconBaseStyle} ${header == "global" ? activeStyle : inactiveStyle}`}>
                        <Globe size={22} />
                    </div>
                    <div title='chats' onClick={() => handleClick("chats")} className={`${iconBaseStyle} ${header == "chats" ? activeStyle : inactiveStyle}`}>
                        {/* <MessageCircleCode size={22} /> */}
                        <MessageSquareText size={22} />
                    </div>
                    <div title='video-calls' onClick={() => handleClick("video")} className={`${iconBaseStyle} ${header == "video" ? activeStyle : inactiveStyle}`}>
                        <Video size={22} />
                    </div>
                    <div title='music' onClick={() => handleClick("music")} className={`${iconBaseStyle} ${header == "music" ? activeStyle : inactiveStyle}`}>
                        <Music size={22} />
                    </div>
                    <div title='calendar' onClick={() => handleClick("calendar")} className={`${iconBaseStyle} ${header == "calendar" ? activeStyle : inactiveStyle}`}>
                        <CalendarRange size={22} />
                    </div>
                </nav>
            </div>
            <div className='flex flex-col gap-y-4 items-center w-full'>
                <div onClick={() => handleClick("settings")} className={`${iconBaseStyle} ${header == "settings" ? activeStyle : "p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 "}`} title='setting'>
                    <Settings size={22} />
                </div>
                <button onClick={handlePanel} className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all cursor-pointer" title={isOpen ? "Close Panel" : "Open Panel"} >
                    {isOpen ? <PanelLeftClose size={22} /> : <PanelLeftOpen size={22} />}
                </button>
            </div>
        </div>
    )
};
export default Sidebar;