import { Page, Request } from '@playwright/test';

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Records every mutating API request (POST, PUT, PATCH, DELETE) so a test can
 * prove that an invalid or blocked form/action was NOT sent to the server.
 */
export function trackWrites(
  page: Page,
  matcher: (url: string) => boolean = (url) => url.includes('/api/')
): Request[] {
  const writes: Request[] = [];

  page.on('request', (req) => {
    if (WRITE_METHODS.has(req.method()) && matcher(req.url())) {
      writes.push(req);
    }
  });

  return writes;
}