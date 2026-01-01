import api from "./api.js";

// Register user
export const registerUser = (userData) => api.post("/users/register", userData);

// Login user
export const loginUser = (userData) => api.post("/users/login", userData);

// Get user profile by ID
export const getUserProfile = (id) => api.get(`/users/profile/${id}`);

// Update user profile by ID
export const updateUserProfile = (id, profileData) => api.put(`/users/profile/${id}`, profileData);
