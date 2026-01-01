import React from 'react'
import { Search } from "lucide-react"
const SearchBar = () => {
    return (
        <div>
            <label htmlFor='search' className='w-[90%] flex items-center gap-x-2 py-2 px-4 rounded-2xl bg-gray-100 hover:outline hover:outline-gray-300 focus-within:ring-2 focus-within:ring-green-400 transition'>
                <Search width={18} />
                <input type="text" id='search' placeholder='Search' className='w-full bg-transparent outline-none border-none' />
            </label>
        </div>
    )
}

export default SearchBar
