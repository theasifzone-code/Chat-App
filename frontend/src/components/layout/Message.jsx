import React from 'react'
import Users from '../common/Users'
import SearchBar from '../common/SearchBar'
import UserProfile from '../layout/UserProfile'
const Message = ({ header }) => {
    const filter = ["All", "Unread", "Favourites"]
    return (
        <div className="w-full">
            <div className="flex flex-col justify-start pl-3 mt-2 gap-3  bg-white">
                <h1 className='font-bold text-2xl capitalize'>{header}</h1>
                {header == "profile" ? <UserProfile /> : <SearchBar />}
                {header == "chats" &&
                    <div className='flex gap-x-2'>
                        {filter.map((txt, index) => <button className='bg-gray-100 px-3 py-2 rounded-2xl outline-1 outline-gray-300 font-semibold focus:bg-green-300 cursor-pointer' key={index}>{txt}</button>)}
                    </div>
                }
            </div>
            <div className='flex flex-col mt-4 gap-y-4'>
                {header == "chats" && (<Users />)}
            </div>
        </div>
    )
}

export default Message
