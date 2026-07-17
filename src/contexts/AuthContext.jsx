import { createContext, useContext, useState, useCallback } from 'react';

// ─── Mock Users ────────────────────────────────────────────────────────────────
const MOCK_USERS = [
  {
    id: 1,
    role: 'user',
    name: 'John Doe',
    email: 'user@powerguard.com',
    password: '123456',
    consumerId: 'CID-001',
    meterNumber: 'MTR-001',
    phone: '+91 9876543210',
  },
  {
    id: 2,
    role: 'admin',
    name: 'Admin User',
    email: 'admin@powerguard.com',
    password: 'admin123',
    consumerId: 'CID-ADM',
    meterNumber: 'MTR-ADM',
    phone: '+91 9999999999',
  },
];

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    // Clear credentials on new browser tab session to ensure it opens to /login first
    const sessionActive = sessionStorage.getItem('pg_session_active');
    if (!sessionActive) {
      localStorage.removeItem('pg_user');
      sessionStorage.setItem('pg_session_active', 'true');
      return null;
    }
    const saved = localStorage.getItem('pg_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Registered users (mock signup store)
  const [registeredUsers, setRegisteredUsers] = useState([...MOCK_USERS]);

  // OTP session state
  const [otpSession, setOtpSession] = useState(null);
  // { email, otp, purpose: 'signup' | 'forgot', pendingUser: {...} }

  const [pendingReset, setPendingReset] = useState(null);
  // { email } — set after OTP verified for forgot password

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = useCallback(
    (email, password, remember = false) => {
      const found = registeredUsers.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!found) {
        return { success: false, message: 'Invalid email or password.' };
      }
      const { password: _pw, ...safeUser } = found;
      if (remember) {
        localStorage.setItem('pg_user', JSON.stringify(safeUser));
      }
      setCurrentUser(safeUser);
      return { success: true, user: safeUser };
    },
    [registeredUsers]
  );

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('pg_user');
  }, []);

  // ── Generate OTP ───────────────────────────────────────────────────────────
  const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

  // ── Send OTP (signup) ──────────────────────────────────────────────────────
  const sendSignupOtp = useCallback((pendingUser) => {
    const otp = generateOtp();
    setOtpSession({ email: pendingUser.email, otp, purpose: 'signup', pendingUser });
    return otp;
  }, []);

  // ── Send OTP (forgot password) ─────────────────────────────────────────────
  const sendForgotOtp = useCallback((email) => {
    const exists = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!exists) return { success: false, otp: null };
    const otp = generateOtp();
    setOtpSession({ email, otp, purpose: 'forgot', pendingUser: null });
    return { success: true, otp };
  }, [registeredUsers]);

  // ── Resend OTP ─────────────────────────────────────────────────────────────
  const resendOtp = useCallback(() => {
    if (!otpSession) return null;
    const otp = generateOtp();
    setOtpSession((prev) => ({ ...prev, otp }));
    return otp;
  }, [otpSession]);

  // ── Verify OTP ─────────────────────────────────────────────────────────────
  const verifyOtp = useCallback(
    (inputOtp) => {
      if (!otpSession) return { success: false, message: 'No active OTP session.' };
      if (inputOtp !== otpSession.otp) {
        return { success: false, message: 'Invalid OTP. Please try again.' };
      }
      if (otpSession.purpose === 'signup') {
        // Complete registration
        setRegisteredUsers((prev) => [...prev, { ...otpSession.pendingUser }]);
        setOtpSession(null);
        return { success: true, purpose: 'signup' };
      }
      if (otpSession.purpose === 'forgot') {
        setPendingReset({ email: otpSession.email });
        setOtpSession(null);
        return { success: true, purpose: 'forgot' };
      }
    },
    [otpSession]
  );

  // ── Reset Password ─────────────────────────────────────────────────────────
  const resetPassword = useCallback(
    (newPassword) => {
      if (!pendingReset) return { success: false };
      setRegisteredUsers((prev) =>
        prev.map((u) =>
          u.email.toLowerCase() === pendingReset.email.toLowerCase()
            ? { ...u, password: newPassword }
            : u
        )
      );
      setPendingReset(null);
      return { success: true };
    },
    [pendingReset]
  );

  const value = {
    currentUser,
    otpSession,
    pendingReset,
    login,
    logout,
    sendSignupOtp,
    sendForgotOtp,
    resendOtp,
    verifyOtp,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;
