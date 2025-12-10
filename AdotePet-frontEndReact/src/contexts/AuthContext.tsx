import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import api from "../api/axios"
import type { UserResponse, LoginResponse, AuthContextData } from "../types/auth";

export const AuthContext = createContext<AuthContextData>({} as AuthContextData);

interface AuthProviderProps {
    children: ReactNode;
}


export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<UserResponse | null>(null);
    const [loading, setLoading] = useState(true);

    // Verifica se já tem token salvo quando o app carrega
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token){
            // Busca os dados do usuário
            api.get<UserResponse>("/auth/me")
                .then(response => {
                    setUser(response.data);
                })
            .catch(() => {
                // Se der erro, remove o token de acesso
                localStorage.removeItem("token");
            })
            .finally(() => {
                setLoading(false);
            });
        
        }else {
            setLoading(false);

        }
    }, []);


    // FUNÇÃO DE LOGIN
    async function login(email: string, password: string): Promise<void> {
        try {
            // Faz requisição de login, passando usuário e senha
            const response = await api.post<LoginResponse>("/auth/login", {
                email,
                password
            });

            const { token, username, email:userEmail } = response.data;
            
            // Salva token no local storage
            localStorage.setItem("token", token);

            // Salva usuário no Context
            setUser({
                id: 0,
                username,
                email: userEmail
            });

        } catch (error: any){
            console.error("Erro no login: ", error);
            
            // Lança erro com mensagem
            if (error.response?.status === 401) {
                throw new Error("Email ou senha inválidos.");
            } else {
                throw new Error("Erro ao fazer login, tente novamente.");
            }
        }
    }

    // Função de logout
    function logout(){
        localStorage.removeItem("token");
        setUser(null);
    }

    
    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}