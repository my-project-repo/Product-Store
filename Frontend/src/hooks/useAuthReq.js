import React, { useEffect } from "react";
import { useAuth } from "@clerk/react";
import api from "../lib/axios";

let interceptorId = null;

const useAuthReq = () => {
  const { isSignedIn, isLoaded, getToken } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;

    if (interceptorId !== null) {
      api.interceptors.request.eject(interceptorId);
      interceptorId = null;
    }

    const interceptor = api.interceptors.request.use(
      async (config) => {
        if (isSignedIn) {
          try {
            const token = await getToken();
            if (token) {
              config.headers.Authorization = `Bearer ${token}`;
            }
          } catch (error) {
            console.error("Failed to get auth token:", error);
          }
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    interceptorId = interceptor;

    return () => {
      if (interceptorId !== null) {
        api.interceptors.request.eject(interceptorId);
        interceptorId = null;
      }
    };
  }, [isSignedIn, isLoaded]);

  return { isSignedIn, isClerkLoaded: isLoaded };
};

export default useAuthReq;
