/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadSession, loadUsers, saveSession, saveUsers } from "../lib/storage";

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@shreencare.com";
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "Shreen@123";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [session, setSession] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([loadUsers(), loadSession()]).then(([loadedUsers, loadedSession]) => {
      if (!mounted) return;
      setUsers(Array.isArray(loadedUsers) ? loadedUsers : []);
      setSession(loadedSession || null);
      setHydrated(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveUsers(users);
  }, [users, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveSession(session);
  }, [session, hydrated]);

  const api = useMemo(() => {
    function signOut() {
      setSession(null);
    }

    function signUp({ name, email, password }) {
      const normalizedEmail = String(email || "").trim().toLowerCase();
      if (!normalizedEmail || !password) {
        return { ok: false, message: "Email and password are required." };
      }
      if (users.some((u) => u.email === normalizedEmail)) {
        return { ok: false, message: "Email already exists." };
      }
      const user = {
        id: crypto.randomUUID(),
        name: name?.trim() || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        password,
        role: "user",
      };
      setUsers((prev) => [...prev, user]);
      setSession({ id: user.id, role: user.role });
      return { ok: true };
    }

    function signIn({ email, password }) {
      const normalizedEmail = String(email || "").trim().toLowerCase();
      const adminUser = users.find((u) => u.role === "admin");

      if (
        (ADMIN_EMAIL && normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) ||
        (adminUser && normalizedEmail === adminUser.email && password === adminUser.password)
      ) {
        setSession({ id: adminUser?.id || "admin", role: "admin", name: adminUser?.name || "SHREEN Admin", email: adminUser?.email || ADMIN_EMAIL });
        return { ok: true };
      }

      const user = users.find(
        (u) => u.email === normalizedEmail && u.password === password
      );
      if (!user) return { ok: false, message: "Invalid credentials." };
      setSession({ id: user.id, role: user.role });
      return { ok: true };
    }

    function signInWithGoogle({ email, name }) {
      const normalizedEmail = String(email || "").trim().toLowerCase();
      if (!normalizedEmail.endsWith("@gmail.com")) {
        return { ok: false, message: "Please use a Gmail account." };
      }

      let user = users.find((u) => u.email === normalizedEmail);
      if (!user) {
        user = {
          id: crypto.randomUUID(),
          name: name?.trim() || normalizedEmail.split("@")[0],
          email: normalizedEmail,
          password: "",
          role: "user",
        };
        setUsers((prev) => [...prev, user]);
      }
      setSession({ id: user.id, role: user.role });
      return { ok: true };
    }

    const currentUser =
      session?.role === "admin"
        ? {
            id: "admin",
            name: "SHREEN Admin",
            email: ADMIN_EMAIL,
            role: "admin",
          }
        : users.find((u) => u.id === session?.id) || null;

    return {
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isAdmin: currentUser?.role === "admin",
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
    };
  }, [users, session]);

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}

