import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [email, setEmail] = useState(() => localStorage.getItem("email") || null);

  function masuk(tokenBaru, emailBaru) {
    localStorage.setItem("token", tokenBaru);
    localStorage.setItem("email", emailBaru);
    setToken(tokenBaru);
    setEmail(emailBaru);
  }

  function keluar() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    setToken(null);
    setEmail(null);
  }

  return (
    <AuthContext value={{ token, email, masuk, keluar }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}