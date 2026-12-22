import { NextResponse, type NextRequest } from 'next/server';
import { isMaintenanceMode, MAINTENANCE_PATH } from '@/lib/maintenance';

/**
 * While maintenance mode is on, every page shows the maintenance page.
 * The response stays 200 because the Fly health check and the preview
 * smoke test both probe "/" and treat any other status as a failed deploy.
 */
export function middleware(request: NextRequest): NextResponse {
  if (!isMaintenanceMode(process.env.MAINTENANCE_MODE)) {
    return NextResponse.next();
  }

  if (request.nextUrl.pathname === MAINTENANCE_PATH) {
    return NextResponse.next();
  }

  const maintenanceUrl = request.nextUrl.clone();
  maintenanceUrl.pathname = MAINTENANCE_PATH;
  maintenanceUrl.search = '';
  return NextResponse.rewrite(maintenanceUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|icon.svg|favicon.ico).*)'],
};
