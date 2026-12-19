import { createStore } from "solid-js/store";

/**
 * Auth Session Store
 *
 * Mengelola state sesi pengguna aktif, profil, dan izin hak akses secara reaktif di sisi klien.
 * Dibangun di atas createStore bawaan SolidJS (pengganti solid-zustand) — state diakses
 * sebagai accessor reaktif lintas fitur tanpa perlu pembungkus JSX (Context Provider).
 */

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
}

export interface AuthState {
  user: UserProfile | null;
  permissions: Array<string>;
  isAuthenticated: boolean;
}

const initialAuthState: AuthState = {
  user: null,
  permissions: [],
  isAuthenticated: false,
};

const [authState, setAuthState] = createStore<AuthState>(initialAuthState);

export function setUser(user: UserProfile | null): void {
  setAuthState({ user, isAuthenticated: user !== null });
}

export function setPermissions(permissions: Array<string>): void {
  setAuthState({ permissions });
}

export function clearAuth(): void {
  setAuthState({ user: null, permissions: [], isAuthenticated: false });
}

export { authState as authStore };
