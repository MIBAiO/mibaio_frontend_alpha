import api from "./apis";

export const register = (data) =>
    api.post("/api/register", data, { skipSessionRefresh: true });
export const login = (data) =>
    api.post("/api/login", data, { skipSessionRefresh: true });
export const verifyUser = (data) =>
    api.post("/api/verify", data, { skipSessionRefresh: true });
export const loginGoogleOAuth = (data) =>
    api.post("/api/oauth/google", data, { skipSessionRefresh: true });

export const requestResetPassword = (data) =>
    api.post("/api/requestResetPassword", data, { skipSessionRefresh: true });
export const passwordReset = (data) =>
    api.post(
        "/api/passwordReset",
        { password: data.password },
        {
            skipSessionRefresh: true,
            params: {
                token: data.token,
                id: data.id,
            },
        }
    );

export const logUserOut = () => api.post("/api/logout");

export const refresh = () => api.get("/api/refresh", { skipSessionRefresh: true });
