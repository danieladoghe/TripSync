export const setAuth = (token: string) => localStorage.setItem("token", token);
export const clearAuth = () => localStorage.removeItem("token");
export const isAuthed = () => Boolean(localStorage.getItem("token"));