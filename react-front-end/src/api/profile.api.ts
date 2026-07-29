import apiUrl from "../service/Interceptor";
import { removeToken } from "../service/tokenService";

export const getProfile = async () => {
  const response = await apiUrl.get("/auth/profile");

  return response.data.user;
};

export const logout = () => {
  removeToken();
  window.location.href = "/";
};

export const getRole = async (): Promise<string> => {
  const response = await apiUrl.get("/users/get-role");
  return response.data.user.role;
};