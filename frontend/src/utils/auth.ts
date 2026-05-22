const TOKEN_KEY = 'auth-storage';

export const getToken = (): string | null => {
  const stored = localStorage.getItem(TOKEN_KEY);
  if (!stored) return null;
  try {
    const data = JSON.parse(stored);
    return data.state?.token || null;
  } catch {
    return null;
  }
};

export const setToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, JSON.stringify({ state: { token } }));
};

export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};