import { createContext } from "react";
import type { User } from "../types/auth.types";

interface AuthContextType {
  authUser: User | null;
  loading: string;
  setAuthUser: (user: User | null) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
