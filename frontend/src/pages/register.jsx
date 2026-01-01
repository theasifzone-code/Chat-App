import React from 'react'
import { registerUser } from '../api/auth.api.js';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phoneNumber: ''
    });
    const navigate = useNavigate();
    const { name, email, password, phoneNumber } = formData;
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await registerUser({ name, email, password, phoneNumber });
            alert('User registered successfully');
            navigate('/login');
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div className='flex flex-col items-center justify-center h-screen'>
            <h1>Register Page</h1>
            <form onSubmit={handleRegister} className='flex flex-col items-center justify-center'>
                <input type="text" name="name" value={name} onChange={handleChange} placeholder="Name" required />
                <input type="email" name="email" value={email} onChange={handleChange} placeholder="Email" required />
                <input type="password" name="password" value={password} onChange={handleChange} placeholder="Password" required />
                <input type="text" name="phoneNumber" value={phoneNumber} onChange={handleChange} placeholder="Phone Number" required />
                <button className='bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600 transition' type="submit">Register</button>
            </form>
        </div>
    )
}

export default register
