import { createContext, useState } from "react";

export const AppContext = createContext({
  users: [],
  addUser: () => {}
});

export function AppProvider({ children }) {
  const [users, setUsers] = useState(["Олексій", "Катя"]);

  function addUser(name) {
    setUsers((prev) => [...prev, name]);
  }

  return (
    <AppContext.Provider value={{ users, addUser }}>
      {children}
    </AppContext.Provider>
  );
}
