import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
}

interface StoredUser extends User {
  salt: string;
  passwordHash: string;
}

interface Session {
  userId: string;
  name: string;
  email: string;
}

type AuthResult = { ok: true } | { ok: false; error: string };

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  ready: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
}

export const USERS_KEY = 'aether.auth.users';
export const SESSION_KEY = 'aether.auth.session';

export const DEMO_EMAIL = 'demo@aether.dev';
export const DEMO_PASSWORD = 'demo1234';

const AuthContext = createContext<AuthContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function fallbackHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    return `${salt}:${fallbackHash(`${salt}:${password}`)}`;
  }
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function createDemoUser(): Promise<StoredUser> {
  const salt = createId();
  return {
    id: 'demo-user',
    name: 'Demo User',
    email: DEMO_EMAIL,
    salt,
    passwordHash: await hashPassword(DEMO_PASSWORD, salt),
  };
}

function readUsers(): StoredUser[] {
  const users = readStorage<StoredUser[] | null>(USERS_KEY, null);
  return Array.isArray(users) ? users : [];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const readyRef = useRef<Promise<void> | null>(null);

  const ensureReady = useCallback((): Promise<void> => {
    if (readyRef.current) return readyRef.current;

    readyRef.current = (async () => {
      const users = readUsers();
      if (users.length === 0) {
        const demo = await createDemoUser();
        writeStorage(USERS_KEY, [demo]);
      }

      const storedSession = readStorage<Session | null>(SESSION_KEY, null);
      if (storedSession) {
        const current = readUsers().find((entry) => entry.id === storedSession.userId);
        if (current) {
          setUser({ id: current.id, name: current.name, email: current.email });
        } else {
          writeStorage(SESSION_KEY, null);
        }
      }

      setReady(true);
    })();

    return readyRef.current;
  }, []);

  useEffect(() => {
    void ensureReady();
  }, [ensureReady]);

  const login = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      await ensureReady();
      const normalized = email.trim().toLowerCase();
      const found = readUsers().find((entry) => entry.email.toLowerCase() === normalized);

      if (!found) return { ok: false, error: 'Invalid email or password.' };

      const hash = await hashPassword(password, found.salt);
      if (hash !== found.passwordHash) {
        return { ok: false, error: 'Invalid email or password.' };
      }

      const session: Session = { userId: found.id, name: found.name, email: found.email };
      writeStorage(SESSION_KEY, session);
      setUser({ id: found.id, name: found.name, email: found.email });
      return { ok: true };
    },
    [ensureReady]
  );

  const register = useCallback(
    async (name: string, email: string, password: string): Promise<AuthResult> => {
      await ensureReady();

      const trimmedName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();

      if (!trimmedName) return { ok: false, error: 'Name is required.' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return { ok: false, error: 'Enter a valid email address.' };
      }
      if (password.length < 8) {
        return { ok: false, error: 'Password must be at least 8 characters.' };
      }

      const users = readUsers();
      if (users.some((entry) => entry.email.toLowerCase() === normalizedEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }

      const salt = createId();
      const newUser: StoredUser = {
        id: createId(),
        name: trimmedName,
        email: normalizedEmail,
        salt,
        passwordHash: await hashPassword(password, salt),
      };

      writeStorage(USERS_KEY, [...users, newUser]);

      const session: Session = { userId: newUser.id, name: newUser.name, email: newUser.email };
      writeStorage(SESSION_KEY, session);
      setUser({ id: newUser.id, name: newUser.name, email: newUser.email });
      return { ok: true };
    },
    [ensureReady]
  );

  const logout = useCallback(() => {
    writeStorage(SESSION_KEY, null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: Boolean(user), ready, login, register, logout }),
    [user, ready, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

export function useAuthOptional(): AuthContextValue | null {
  return useContext(AuthContext);
}
