import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState('Admin');
  const [userName, setUserName] = useState('Satheesh Kumar');
  
  let avatarUrl = '';
  if (role === 'Admin') avatarUrl = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80';
  else if (role === 'Faculty') avatarUrl = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80';
  else avatarUrl = 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80';

  const user = {
    name: userName,
    role: role,
    avatar: avatarUrl
  };

  return (
    <AuthContext.Provider value={{ user, role, setRole, setUserName }}>
      {children}
    </AuthContext.Provider>
  );
};
