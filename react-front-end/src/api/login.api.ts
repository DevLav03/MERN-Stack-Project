import api from "axios";

export const loginApi = (data: {
  email: string;
  password: string;
}) => {
  return api.post("http://localhost:5000/api/auth/login", data);
};
