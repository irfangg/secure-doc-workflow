export interface LoginResponse {
  token: string;
}

// export interface User {
//   userId: string;
//   role: string;
// }

export interface User {
  name: string;
  role: string;
}

export interface AuthContextType {
  token: string | null;
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}