import React, { createContext, useContext, useState, ReactNode } from 'react'

// Create context
const UserContext = createContext<any>(null)

// Provider component
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState({
    name: "krushan",
    email: "krushan@gmail.com",
    age: 20
  })

  const updateUser = (newUser: any) => {
    setUser(newUser)
  }

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}

// Custom hook
export const useUser = () => useContext(UserContext)

export default UserContext
