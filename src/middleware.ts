import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isAdminPath = request.nextUrl.pathname.startsWith('/shibu-admin');
  const isLoginPage = request.nextUrl.pathname === '/shibu-admin/login';
  
  if (isAdminPath) {
    const authCookie = request.cookies.get('admin_session');
    
    // If not authenticated and trying to access the dashboard, redirect to login
    if (authCookie?.value !== 'authenticated' && !isLoginPage) {
      return NextResponse.redirect(new URL('/shibu-admin/login', request.url));
    }
    
    // If authenticated and trying to access the login page, redirect to dashboard
    if (authCookie?.value === 'authenticated' && isLoginPage) {
      return NextResponse.redirect(new URL('/shibu-admin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/shibu-admin/:path*'],
};
