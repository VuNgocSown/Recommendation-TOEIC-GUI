import { createContext, useContext, useState, type ReactNode } from 'react';

interface UserContextType {
  targetScore: string;
  setTargetScore: (score: string) => void;
  fullName: string;
  setFullName: (name: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [targetScore, setTargetScore] = useState('800');
  const [fullName, setFullName] = useState('John Doe');

  return (
    <UserContext.Provider value={{ targetScore, setTargetScore, fullName, setFullName }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};