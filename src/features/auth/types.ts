export interface User {
    id: string;
    mobile: string;
    createdAt: string;
    salaryDate: number; // 1-31
    points: number;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
}
