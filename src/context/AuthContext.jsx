import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : {};
  });

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem("user", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const register = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) return false;
    const newUser = { email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const addTodo = (title) => {
    if (!user) return;
    const userTodos = todos[user.email] || [];
    const newTodo = {
      id: Date.now(),
      title,
      createdAt: new Date().toLocaleString(),
      status: false
    };
    const updatedTodos = { ...todos, [user.email]: [...userTodos, newTodo] };
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  const toggleTodo = (id) => {
    if (!user) return;
    const userTodos = todos[user.email] || [];
    const updated = userTodos.map(t =>
      t.id === id ? { ...t, status: !t.status } : t
    );
    const updatedTodos = { ...todos, [user.email]: updated };
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, addTodo, toggleTodo, todos }}>
      {children}
    </AuthContext.Provider>
  );
};
