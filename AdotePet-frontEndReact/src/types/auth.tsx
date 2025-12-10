export interface UserResponse {
    id: number;
    username: string;
    email: string
}

export interface LoginResponse {
    token: string;
    username: string;
    email: string;
}

export interface AuthContextData {
    user: UserResponse | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}