import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { auth, googleProvider, isOwnerUser, testConnection } from "./firebase";

interface FirebaseAuthContextValue {
  authReady: boolean;
  user: User | null;
  isOwner: boolean;
  signingIn: boolean;
  signInWithGoogle: () => Promise<User | null>;
  signOutFirebase: () => Promise<void>;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOutFirebase = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo<FirebaseAuthContextValue>(
    () => ({
      authReady,
      user,
      isOwner: isOwnerUser(user),
      signingIn,
      signInWithGoogle,
      signOutFirebase,
    }),
    [authReady, user, signingIn, signInWithGoogle, signOutFirebase],
  );

  return <FirebaseAuthContext.Provider value={value}>{children}</FirebaseAuthContext.Provider>;
}

export function useFirebaseAuth(): FirebaseAuthContextValue {
  const ctx = useContext(FirebaseAuthContext);
  if (!ctx) {
    throw new Error("useFirebaseAuth must be used inside FirebaseAuthProvider");
  }
  return ctx;
}
