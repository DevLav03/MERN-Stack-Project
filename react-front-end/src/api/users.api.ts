import apiUrl from "../service/Interceptor";

export type UserRole = "admin" | "user";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
}

export interface UpdateUserPayload {
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

export interface GetUsersParams {
  page: number;
  limit: number;
  search?: string;
  role?: UserRole | "";
  sort?: "asc" | "desc";
}

export const getUsersApi = (params: GetUsersParams) => {
  return  apiUrl.get("/users/userdata", { params });
}

export const createUserApi = (data: CreateUserPayload) =>{
  return apiUrl.post("/users/userdata", data);
}

export const updateUserApi = (id: string, data: UpdateUserPayload) => {
  return  apiUrl.put(`/users/userdata/${id}`, data);
}

export const deleteUserApi = (id: string) => {
  return  apiUrl.delete(`/users/userdata/${id}`);
}
 