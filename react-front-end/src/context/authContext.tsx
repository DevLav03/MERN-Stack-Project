// import { createContext, useContext, useEffect, useState } from "react";
// import {
//   getToken,
//   isTokenExpired,
//   removeToken,
//   setToken,
// } from "../service/tokenService";

// type AuthContextType = {
//   isAuthenticated: boolean;
//   login: (token: string) => void;
//   logout: () => void;
// };

// const AuthContext = createContext<AuthContextType | null>(null);

// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   const logout = () => {
//     removeToken();
//     setIsAuthenticated(false);
//   };

//   const login = (token: string) => {
//     setToken(token);
//     setIsAuthenticated(true);
//   };

//   // 🔥 Auto-check on app load + expiry watcher
//   useEffect(() => {
//     const token = getToken();

//     if (!token || isTokenExpired(token)) {
//       logout();
//       return;
//     }

//     setIsAuthenticated(true);

//     const interval = setInterval(() => {
//       const token = getToken();
//       if (!token || isTokenExpired(token)) {
//         logout();
//       }
//     }, 30000); // check every 30 sec (professional balance)

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be inside AuthProvider");
//   return ctx;
// };
