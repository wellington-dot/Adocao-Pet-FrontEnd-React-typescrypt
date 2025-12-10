import { useContext } from "react"; 
import { AuthContext } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

export default function Dashboard() {
    const { user, logout, loading } = useContext(AuthContext);

    if (loading){
        return <div>Carregando...</div>
    }

    if (!user){
        return <Navigate to="/login" />;
    }

    return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      <p>Bem-vindo, {user.username}!</p>
      <p>Email: {user.email}</p>
      
      <button onClick={logout}>Sair</button>
    </div>
  );
}