import apiUrl from "../service/Interceptor";

export const getUsersApi = () => {
  return apiUrl.get("/users/userdata");
};