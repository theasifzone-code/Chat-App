import { createContext } from "react";
import { getUserProfile } from '../api/auth.api.js';
import { useState, useEffect } from "react";
export const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
    const [userData, setUserData] = useState(null);
    // api call to get user data
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const id = localStorage.getItem("userId");
                const res = await getUserProfile(id);
                // console.log("ApiProvider fetched:", res.data)
                setUserData(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUser();
    }, []);

    return (
        <ApiContext.Provider value={{ userData }}>
            {children}
        </ApiContext.Provider>
    );
};

