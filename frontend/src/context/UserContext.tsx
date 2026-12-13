"use client";

import {
  AuthContext,
  AuthProvider,
  useAuth,
} from "./AuthContext";

/**
 * Re-export AuthContext as UserContext for backward compatibility.
 */
export const UserContext = AuthContext;
export const UserProvider = AuthProvider;
export const useUser = useAuth;
