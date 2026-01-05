import axios from "axios";
import { fetchLogout } from "@/store/reducers/actionCreator/authAction.ts";
import AuthService from "@/services/AuthService.ts";
import type { ResponseType } from "@/types/Auth.ts";
import { setupStore } from "@/store";

const $api = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_API_URL,
});

$api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

$api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    try {
      const originalRequest = error.config;

      const authEndpoints = [
        "/auth/authorization",
        "/auth/authorization/discord",
        "/auth/login",
      ];

      if (
        authEndpoints.some((endpoint) =>
          originalRequest.url?.includes(endpoint),
        )
      ) {
        return Promise.reject(error);
      }

      if (error.response.statusCode === 401) {
        const response: ResponseType = await AuthService.checkAuth().then(
          (user) => {
            return user.data;
          },
        );
        localStorage.setItem("token", response.accessToken);
        await $api.request(originalRequest);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error?.response?.status === 401) {
          setupStore().dispatch(fetchLogout());
        }
      }
    }
  },
);

export default $api;
