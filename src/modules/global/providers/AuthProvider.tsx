"use client";

import { IUserAuthCookie } from "@global/interface/user-auth-cookie.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useEffect } from "react";

export const AuthProvider = ({
  children,
  userAuth,
}: {
  children: React.ReactNode;
  userAuth: IUserAuthCookie | null;
}) => {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setInitialValues);

  useEffect(() => {
    if (!user) {
      setUser({
        email: userAuth?.userEmail ?? "",
        code: userAuth?.userCode ?? "",
        fullname: userAuth?.userFullName ?? "",
        user: userAuth?.userName ?? "",
        environment: userAuth?.userEnvironment ?? "",
        isLogged: userAuth?.userLogued ?? false,
      });
    }
  }, [user, userAuth]);

  return <>{children}</>;
};
