import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase/config";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubRole = null;

    const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
      if (unsubRole) {
        unsubRole();
        unsubRole = null;
      }

      setUser(firebaseUser);

      if (!firebaseUser) {
        setRole(null);
        setLoading(false);
        return;
      }

      unsubRole = onSnapshot(doc(db, "users", firebaseUser.uid), (snap) => {
        setRole(snap.exists() ? snap.data().role || "user" : "user");
        setLoading(false);
      });
    });

    return () => {
      unsubAuth();
      if (unsubRole) unsubRole();
    };
  }, []);

  const value = {
    user,
    role,
    isAdmin: role === "admin",
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
