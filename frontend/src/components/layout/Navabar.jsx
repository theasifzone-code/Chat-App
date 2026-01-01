import { Video, Info, PhoneCall } from 'lucide-react';
import { useContext } from 'react';
import { ApiContext } from '../../context/APiContext';


const Navbar = () => {
    const { userData } = useContext(ApiContext);
    return (
        <div className=" w-full">
            <div className="flex items-center justify-between px-4 py-2 sm:px-6">
                {/* Profile Info */}
                <div className="flex items-center gap-3">
                    {userData ? (
                        <>
                            <img src={userData?.avatar} alt="logo" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" />
                            <div className="flex flex-col">
                                <h1 className="font-semibold text-sm sm:text-base">{userData.name}</h1>
                                <p className="text-xs sm:text-sm text-green-500">Online</p>
                            </div>
                        </>
                    ) : (
                        <>
                            <img src="https://i.pravatar.cc/150" alt="logo" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" />
                            <div className="flex flex-col">
                                <h1 className="font-semibold text-sm sm:text-base">John Doe</h1>
                                <p className="text-xs sm:text-sm text-green-500">Online</p>
                            </div>
                        </>
                    )}

                </div>
                {/* Action Icons */}
                <div className="flex items-center gap-4 sm:gap-6">
                    <button className="p-1 rounded-full hover:bg-green-100 text-green-500 transition cursor-pointer" aria-label="Video Call">
                        <Video size={20} />
                    </button>
                    <button className="p-1 rounded-full hover:bg-green-100 text-green-500 transition cursor-pointer" aria-label="Video Call">
                        <PhoneCall size={18} />
                    </button>
                    <button className="p-1 rounded-full hover:bg-gray-100 text-gray-600 transition cursor-pointer" aria-label="Info" title='info' >
                        <Info size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
