'use server'

import { IUserAuthCookie } from "@global/interface/user-auth-cookie.interface";
import { UserResponse } from "modules/auth/interface/login.interface";
import { cookies } from "next/headers";

const TOKEN_NAME = 'token';
const SESSION_BACKEND = 'JSESSIONID';
const AUTH = "user-auth"

export const setTokenCookie = async (token: string) => {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_NAME, token);
};

export const setUserAuthCookie = async (user: UserResponse) => {
  const userCookie = {
    userCode: user.codUsu,
    userName: user.usuario,
    userFullName: user.nombre,
    userEmail: user.correo,
    userLogued: true,
  }
  const cookieStore = await cookies();
  cookieStore.set(AUTH, JSON.stringify(userCookie));
}

export const getTokenFromCookie = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_NAME);
  return token?.value ?? null;
};

export const getUserAuthCookie = async ():Promise<IUserAuthCookie | null> => {
  const cookieStore = await cookies();
  const userAuth = cookieStore.get(AUTH);
  const user = userAuth?.value ? JSON.parse(userAuth.value) : null;
  return user;
}

export const removeTokenCookie = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_NAME);
};

export const removeSessionBackend = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_BACKEND)
};

export const removeUserAuthCookie = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH);
}

export const removeAllCookies = async () => {
  await removeTokenCookie();
  await removeSessionBackend();
  await removeUserAuthCookie();
}
