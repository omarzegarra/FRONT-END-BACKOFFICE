"use client";

import { useMutation } from "@tanstack/react-query";
import { getAuthorized } from "./authorized.service";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { setTokenCookie, setUserAuthCookie } from "@global/utils/cookies";
import { getProfile } from "modules/auth/services/login.service";

const REDIRECT_URI = process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI!;
const CLIENT_ID = process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID!;
const CODE_VERIFIER = process.env.NEXT_PUBLIC_OAUTH_CODE_VERIFIER!;

export const useAuthorized = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const setLoader = useLoaderStore((state) => state.setLoader);
  const setAuth = useAuthStore((state) => state.setInitialValues);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["getAuthorized"],
    mutationFn: async () => {
      setLoader(true);
      const newFormData = new FormData();
      newFormData.append("grant_type", "authorization_code");
      newFormData.append("redirect_uri", REDIRECT_URI);
      newFormData.append("client_id", CLIENT_ID);
      newFormData.append("code_verifier", CODE_VERIFIER);
      newFormData.append("code", searchParams.get("code") as string);
      const response = await getAuthorized(newFormData);
      await setTokenCookie(response.access_token);

      // El login (incl. MFA) ya ocurrió en Microsoft. Con el token emitido
      // recuperamos el perfil para poblar la cookie de sesión y entrar directo.
      const profile = await getProfile({ usuario: response.usuario });
      await setUserAuthCookie(profile);
      setAuth({
        email: profile.correo,
        fullname: profile.nombre,
        code: profile.codUsu,
        user: profile.usuario,
        isLogged: true,
      });
    },
    onSuccess: () => {
      router.push("/intranet");
    },
    onError: (error) => {
      console.error("Error during authorization:", error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  useEffect(() => {
    if (searchParams.get("code")) {
      mutateAsync();
    }
  }, [searchParams]);

  return {
    isPending,
  };
};
