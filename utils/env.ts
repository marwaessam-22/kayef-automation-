export interface AdminCredentials {
  user: string;
  pass: string;
}

export function getBaseUrl(): string {
  const url = process.env.BASE_URL?.trim();
  if (!url) {
    throw new Error('BASE_URL is not set. Copy .env.example to .env and fill it in.');
  }
  return url;
}

export function admin(): AdminCredentials {
  const user = process.env.ADMIN_USER?.trim();
  const pass = process.env.ADMIN_PASS?.trim();

  if (!user || !pass) {
    throw new Error('ADMIN_USER and ADMIN_PASS must both be set in .env or CI secrets.');
  }

  return { user, pass };
}