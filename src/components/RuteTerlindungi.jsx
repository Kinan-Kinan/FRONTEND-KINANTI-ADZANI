import { Navigate } from "react-router";
import { useAuth } from "../AuthContext.jsx";

function RuteTerlindungi({ children }) {
  const { token } = useAuth();

  // replace dipakai agar tombol Back browser tidak membawa kembali ke rute yang ditolak.
  if (!token) {
    return <Navigate to="/masuk" replace />;
  }

  return children;
}

export default RuteTerlindungi;