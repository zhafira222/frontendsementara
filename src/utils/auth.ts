import { LoginResponse } from "@/types/user";

const TOKEN_KEY = "access_token";
const ROLE_KEY = "user_role";

export const saveAuth = (data: LoginResponse) => {
  localStorage.setItem(TOKEN_KEY, data.accessToken);
  localStorage.setItem(ROLE_KEY, data.user.role);
};

export const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
};

export const getRole = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ROLE_KEY);
};

export const logout = () => {
  localStorage.clear();
};