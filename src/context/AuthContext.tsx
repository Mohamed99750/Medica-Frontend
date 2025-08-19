import React, { useEffect, useState } from "react";
import type { User } from "../types/auth.types";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { getMeAction } from "../store/auth/auth.action";
import Cookies from "js-cookie";
import { AuthContext } from "./authContext";
import Loader from "../components/ui/Loader";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useSelector((state: RootState) => state.auth);
  useEffect(() => {
    const token = Cookies.get("token");
    console.log("token", token, user);
    if (token && user) {
      setAuthUser(user);
    }
    if (!token && !user) {
      setAuthUser(null);
    }
    if (token && !user) {
      dispatch(getMeAction());
    }
  }, [user, dispatch]);

  if (loading === "getMe") {
    return <Loader />;
  }

  return (
    <AuthContext.Provider value={{ authUser, loading, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
};
