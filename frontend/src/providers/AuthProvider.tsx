import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError, api, type User } from "../lib/api";
import { AuthContext, type AuthStatus } from "./AuthContext";

const AUTH_CHANNEL_NAME = "syncode-auth";
const AUTH_CHANGED_MESSAGE = "session-changed";

function notifyOtherTabs() {
  if (typeof BroadcastChannel === "undefined") {
    return;
  }
  const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
  channel.postMessage(AUTH_CHANGED_MESSAGE);
  channel.close();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const refresh = useCallback(async () => {
    setStatus("loading");
    try {
      const result = await api.me();
      setUser(result.user);
      setStatus("authenticated");
    } catch (error) {
      setUser(null);
      setStatus(
        error instanceof ApiError && error.status === 401
          ? "unauthenticated"
          : "unavailable",
      );
    }
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") {
      return;
    }

    const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
    channel.onmessage = (event: MessageEvent<unknown>) => {
      if (event.data === AUTH_CHANGED_MESSAGE) {
        void refresh();
      }
    };
    return () => channel.close();
  }, [refresh]);

  useEffect(() => {
    let active = true;
    api
      .me()
      .then(({ user: currentUser }) => {
        if (active) {
          setUser(currentUser);
          setStatus("authenticated");
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setUser(null);
          setStatus(
            error instanceof ApiError && error.status === 401
              ? "unauthenticated"
              : "unavailable",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const result = await api.login(email, password);
    setUser(result.user);
    setStatus("authenticated");
    notifyOtherTabs();
  }, []);

  const signInWithOtp = useCallback(async (email: string, otp: string) => {
    const result = await api.loginWithOtp(email, otp);
    setUser(result.user);
    setStatus("authenticated");
    notifyOtherTabs();
  }, []);

  const signUp = useCallback(
    async (input: {
      email: string;
      displayName: string;
      password: string;
      otp: string;
    }) => {
      const result = await api.register(input);
      setUser(result.user);
      setStatus("authenticated");
      notifyOtherTabs();
    },
    [],
  );

  const signOut = useCallback(async () => {
    await api.logout();
    setUser(null);
    setStatus("unauthenticated");
    notifyOtherTabs();
  }, []);

  const updateProfile = useCallback(
    async (input: {
      displayName?: string;
      username?: string | null;
      bio?: string | null;
      avatarUrl?: string | null;
    }) => {
      const result = await api.updateProfile(input);
      setUser(result.user);
    },
    [],
  );

  const value = useMemo(
    () => ({
      status,
      user,
      signIn,
      signInWithOtp,
      signUp,
      signOut,
      updateProfile,
      refresh,
    }),
    [
      status,
      user,
      signIn,
      signInWithOtp,
      signUp,
      signOut,
      updateProfile,
      refresh,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
