export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
export const servicesEnabled = Boolean(apiBaseUrl);
export const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim()
    || "640213126047-mu94j9q46gbajonino9lcudcu2ha02ek.apps.googleusercontent.com";
