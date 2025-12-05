export const ACCESS_STORAGE_KEY = 'site_access_granted';

export function getSitePassword(): string {
  const envPassword = (import.meta as any).env?.VITE_SITE_PASSWORD as string | undefined;
  return envPassword ?? '';
}

export function hasAccess(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(ACCESS_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function grantAccess(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(ACCESS_STORAGE_KEY, 'true');
    }
  } catch {
    // ignore
  }
}

export function revokeAccess(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(ACCESS_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

export function validatePassword(input: string): boolean {
  const configured = getSitePassword();
  if (!configured) {
    // If no password configured, treat as unlocked (no-op validation).
    return true;
  }
  return input === configured;
}


