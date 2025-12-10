import { useState, useContext } from "react";
import type { FormEvent } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";



export default function Login(){
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("")
        setLoading(true);

        try {
            await login(email, password);
            navigate("/");
        
        } catch (err: any) {
            setError(err.message || "Erro ao fazer login");
        
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ maxWidth: "400px", margin: "100px auto", padding: "20px" }}>
        <h1>Login</h1>
        
        <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
            <label>Email:</label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
            </div>

            <div style={{ marginBottom: "15px" }}>
            <label>Senha:</label>
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
            </div>

            {error && (
            <div style={{ color: "red", marginBottom: "15px" }}>
                {error}
            </div>
            )}

            <button
            type="submit"
            disabled={loading}
            style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: loading ? "not-allowed" : "pointer"
            }}
            >
            {loading ? "Entrando..." : "Entrar"}
            </button>
        </form>
        </div>
    );
}