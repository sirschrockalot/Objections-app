'use client';

import { useEffect, useState } from 'react';
import { isAuthenticated, getCurrentUser, fetchCurrentUser, setCurrentUser } from '@/lib/auth';
import { loginLink, trySharedSignIn } from '@/lib/sharedSession';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ForcePasswordChangeModal from './ForcePasswordChangeModal';
import SessionTimeoutWarning from './SessionTimeoutWarning';
import { initializeActivityTracking, stopActivityTracking, resetSession } from '@/lib/sessionTimeout';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { error as logError } from '@/lib/logger';

type AuthMode = 'login' | 'register';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const [isChecking, setIsChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [sharedLoginUrl, setSharedLoginUrl] = useState<string | null>(null);
  const [sharedDenied, setSharedDenied] = useState<string | null>(null);
  // Hidden break-glass: ?password=1 shows the old password form (for when the suite login is down).
  // The "Loading" screen renders first either way, so reading the URL here cannot cause a mismatch.
  const [usePassword] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('password') === '1',
  );

  useEffect(() => {
    let activityCleanup: (() => void) | null = null;

    // Check authentication status and password change requirement
    const checkAuth = async () => {
      let auth = isAuthenticated();
      if (!auth) {
        // Presidential Digs sign-in first; if it is off or unreachable the password form shows as before.
        const shared = await trySharedSignIn();
        if (shared.status === 'signed-in') {
          setCurrentUser(shared.user);
          auth = true;
        } else if (shared.status === 'needs-login') {
          setSharedLoginUrl(shared.loginUrl);
        } else if (shared.status === 'denied') {
          setSharedDenied(shared.message);
        }
      }
      setAuthenticated(auth);
      
      if (auth) {
        // Initialize session timeout tracking
        resetSession();
        activityCleanup = initializeActivityTracking();
        
        // Check if user must change password
        try {
          const fullUser = await fetchCurrentUser();
          if (fullUser?.mustChangePassword) {
            setMustChangePassword(true);
          } else {
            setMustChangePassword(false);
          }
        } catch (error) {
          logError('Failed to check password change requirement', error);
          setMustChangePassword(false);
        }
      } else {
        // Stop tracking if not authenticated
        stopActivityTracking();
      }
      
      setIsChecking(false);
    };

    void checkAuth();

    // Listen for storage changes (for multi-tab support)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'response-ready-current-user-id') {
        void checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      if (activityCleanup) {
        activityCleanup();
      }
      stopActivityTracking();
    };
  }, []);

  const handleAuthSuccess = async () => {
    setAuthenticated(true);
    // Reset session timeout on successful login
    resetSession();
    initializeActivityTracking();
    
    // Check if password change is required after login
    try {
      const fullUser = await fetchCurrentUser();
      if (fullUser?.mustChangePassword) {
        setMustChangePassword(true);
      }
    } catch (error) {
      logError('Failed to check password change requirement', error);
    }
  };

  const handlePasswordChanged = async () => {
    // Refresh user data
    try {
      const updatedUser = await fetchCurrentUser();
      if (updatedUser && !updatedUser.mustChangePassword) {
        setMustChangePassword(false);
      }
    } catch (error) {
      logError('Failed to refresh user after password change', error);
    }
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!authenticated && (sharedLoginUrl || sharedDenied) && !usePassword) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-md rounded-lg border bg-white p-6 text-center shadow-sm dark:bg-gray-800">
          <h1 className="mb-2 text-2xl font-semibold">ResponseReady</h1>
          {sharedDenied ? (
            <p className="mb-4 text-sm text-red-600">{sharedDenied}</p>
          ) : (
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">Sign in with your Presidential Digs account.</p>
          )}
          {sharedLoginUrl && (
            <a
              href={loginLink(sharedLoginUrl)}
              className="block rounded bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
            >
              Sign in with Presidential Digs
            </a>
          )}
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
        <AnimatePresence mode="wait">
          {authMode === 'login' ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <LoginForm
                onSuccess={handleAuthSuccess}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="register"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <RegisterForm
                onSuccess={handleAuthSuccess}
                onSwitchToLogin={() => setAuthMode('login')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Show forced password change modal if required
  if (mustChangePassword) {
    return <ForcePasswordChangeModal onPasswordChanged={handlePasswordChanged} />;
  }

  return (
    <>
      <SessionTimeoutWarning
        onExtend={() => {
          resetSession();
        }}
        onLogout={async () => {
          setAuthenticated(false);
        }}
      />
      {children}
    </>
  );
}

