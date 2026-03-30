import { useCallback, useState } from "react";

const USER_ID_KEY = "turf_userId";
const PHONE_KEY = "turf_phone";

export function useAuth() {
  const [userId, setUserId] = useState<string | null>(() =>
    localStorage.getItem(USER_ID_KEY),
  );
  const [phone, setPhone] = useState<string | null>(() =>
    localStorage.getItem(PHONE_KEY),
  );

  const saveAuth = useCallback((uid: string, ph: string) => {
    localStorage.setItem(USER_ID_KEY, uid);
    localStorage.setItem(PHONE_KEY, ph);
    setUserId(uid);
    setPhone(ph);
  }, []);

  const clearAuth = useCallback(() => {
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(PHONE_KEY);
    setUserId(null);
    setPhone(null);
  }, []);

  return { userId, phone, isLoggedIn: !!userId, saveAuth, clearAuth };
}
