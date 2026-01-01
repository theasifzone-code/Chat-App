import { Pencil, Copy } from 'lucide-react';
import { useContext } from 'react';
import { ApiContext } from '../../context/APiContext';

const UserProfile = () => {
    const { userData } = useContext(ApiContext);
    return (
        <div className="flex justify-center items-center p-3">
            <div key={userData._id} className="flex flex-col pr-3 gap-y-5 w-full max-w-md">
                {/* Avatar */}
                <div className="flex justify-center">
                    <img src={userData.avatar} alt="avatar" className="w-24 h-24 rounded-full object-cover border-4 border-green-400 shadow-md" />
                </div>
                {/* Name */}
                <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <div className="flex justify-between items-center">
                        <p className="text-base font-semibold text-gray-800">
                            {userData.name}
                        </p>
                        <Pencil className="w-5 h-5 text-gray-400 hover:text-green-500 cursor-pointer" />
                    </div>
                </div>
                {/* about */}
                <div>
                    <p className="text-sm text-gray-500">About</p>
                    <div className="flex justify-between items-center">
                        <p className="text-gray-700">{userData.about || "Not added"}</p>
                        <Pencil className="w-5 h-5 text-gray-400 hover:text-green-500 cursor-pointer" />
                    </div>
                </div>
                {/* Email */}
                <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <div className="flex justify-between items-center">
                        <p className="text-gray-700 break-all">{userData.email}</p>
                        <Copy className="w-5 h-5 text-blue-400 hover:text-blue-600 cursor-pointer" />
                    </div>
                </div>
                {/* Phone */}
                <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <div className="flex justify-between items-center">
                        <p className="text-gray-700">{userData.phoneNumber || "Not added"}</p>
                        <Copy className="w-5 h-5 text-blue-400 hover:text-blue-600 cursor-pointer" />
                    </div>
                </div>
                {/* Update Button */}
                <button className="mt-4 bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition text-sm">
                    Update Profile
                </button>
            </div>
        </div>
    );
};

export default UserProfile;
