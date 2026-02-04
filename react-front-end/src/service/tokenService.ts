const TOKEN_KEY = "auth_token";
type JwtPayload = {
  exp: number;
};


export const setToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const removeToken  = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isLoggedIn = () => {
  return !!getToken();
};

export const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1])) as JwtPayload;
    const now = Math.floor(Date.now() / 1000);
    return payload.exp <= now;
  } catch {
    return true; // invalid token = expired
  }
};
