export interface LocalUser {
  id: string;
  email?: string;
}

export function useAuth() {
  return {
    user: null as LocalUser | null,
    loading: false,
    isAuthenticated: false,
    logout: async () => {},
  };
}
