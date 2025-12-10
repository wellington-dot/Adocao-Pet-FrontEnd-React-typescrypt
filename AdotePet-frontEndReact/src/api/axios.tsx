import axios from "axios";

// Cria uma instancia customizada
const api = axios.create({
    baseURL: "http://localhost:8080",
    timeout: 10000   // tempo de espera
})

// Adiciona o token na requisição
// Assim não preciso passar o token toda vez a cada requisição
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token){
        config.headers.Authorization = 'Bearer ${token}';
    }
    return config;
})


// Captura erro de token espirado
api.interceptors.response.use(
    (response) => response, // Se deu certo, só retorna

    (error) => { // Se retornou 401, token espirado
        if (error.response?.status === 401){
            localStorage.removeItem("token"); // remove o token inválido
            window.location.href = "/login" // redireciona para a tela de login
        }
        return Promise.reject(error) // repassa o erro
    }
)

export default api;