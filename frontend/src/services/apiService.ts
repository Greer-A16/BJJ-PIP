import { getToken } from "./authService";

export const apiClient = async (
  url: string,
  options: RequestInit = {}
) => {
  const token = getToken();

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      "x-access-token": token || "",
    },
  });

  if (response.status === 401) {
    console.log("401 RECEIVED");

    localStorage.removeItem("token");
    window.location.href = "/login";

    throw new Error("Session expired");
  }

  return response;
};