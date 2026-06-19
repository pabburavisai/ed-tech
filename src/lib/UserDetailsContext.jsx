// src/lib/UserDetailsContext.jsx
import { createContext, useContext } from 'react';

export const UserDetailsContext = createContext(null);
export const useUserDetails = () => useContext(UserDetailsContext);