import React, { useState } from 'react'
import { loginUser } from '../api/auth.api.js';
import { useNavigate } from 'react-router-dom';
const Login = () => {
const [formData,setFormData] = useState({email:"",password:""});
const navigate = useNavigate();
const {email,password} = formData;
const handleChange = (e) => {
    setFormData({...formData,[e.target.name]:e.target.value});
}

const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle login logic here
    try {
        const response = await loginUser({email,password});
        alert("Login successful");   
        localStorage.setItem("userId",response.data.userId);
        navigate('/home');
    } catch (error) {
        alert("Login failed");
    }
}
  return (
    <div>
    <h1>Login Page</h1>
    <form onSubmit={handleSubmit}>
        <input type="email" name="email" value={email} onChange={handleChange} placeholder="Email" required />
        <input type="password" name="password" value={password} onChange={handleChange} placeholder="Password" required />
        <button type="submit">Login</button>
    </form>  
    </div>
  )
}

export default Login
