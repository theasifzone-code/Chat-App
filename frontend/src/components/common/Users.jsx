import React from 'react'
import logo from "../../assets/my.jpg"
import DoubleTick from './DoubleTick'
const Users = () => {
    return (
        <div className='flex px-3 gap-x-3 items-center  hover:bg-gray-300 py-1 cursor-pointer'  >
            <img src={logo} alt="logo" className='w-12 h-12 rounded-full ' />
            <div className='flex justify-between items-center gap-x-4 w-full text-sm'>
                <div>
                    <h1 className='font-bold'>John Doe</h1>
                    <p className='text-gray-400'>How are you doing?</p>
                </div>
                <div>
                    <p>6:16</p>
                    <DoubleTick seen={true} />
                </div>
            </div>
        </div>
    )
}

export default Users
