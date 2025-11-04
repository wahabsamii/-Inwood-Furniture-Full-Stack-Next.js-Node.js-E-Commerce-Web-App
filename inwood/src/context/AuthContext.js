"use client";

import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null
  });

  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setAuth({ user: parsedUser });

          // Optional: if your backend uses cookies, still keep credentials true
          axios.defaults.withCredentials = true;
        }
      } catch (error) {
        console.error("Error loading user:", error);
      }
    };

    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={[auth, setAuth]}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export { AuthProvider };


// "use client";

// import {createContext, useContext, useEffect, useState} from "react";

// export const AuthContext = createContext();

// const AuthProvider = ({children}) => {
//     const [auth, setAuth] = useState({
//         user: null,
//         // token: ''
//     });

//     useEffect(() => {
//         const loadContent = async() => {
//             try {
//                 const data = await localStorage.getItem('user');
//                 // if (data) {
//                     const parseData = await JSON.parse(data);
//                     setAuth({
//                         user: parseData.user,
//                         // token: parseData.token
//                     })
//                     axios.default.headers.common["Authorization"] = `Bearer ${parseData.token}`
//                 }
//             } catch (error) {
//                 console.log(error)
//             }
//         }
//         loadContent()
//     }, [])

//     return(
//     <AuthContext.Provider value={[auth, setAuth]}>
//         {children}
//     </AuthContext.Provider>
// )

// }


// const useAuth = () => useContext(AuthContext);
// export {useAuth, AuthProvider};

