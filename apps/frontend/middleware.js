import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const isAuth = !!req.nextauth.token;
    
    // Ignore static files, api routes, and public pages
    if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname === '/login' || pathname === '/signup' || pathname === '/' || pathname.endsWith('.png') || pathname.endsWith('.svg')) {
      return NextResponse.next();
    }

    if (isAuth) {
      const targetRole = req.nextauth.token.targetRole;
      
      // If user hasn't selected a role, redirect to onboarding
      if (!targetRole && pathname !== '/onboarding') {
        return NextResponse.redirect(new URL('/onboarding', req.url));
      }
      
      // If user has a role but is trying to access onboarding, redirect to dashboard
      if (targetRole && pathname === '/onboarding') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }
    
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: '/login',
    }
  }
);

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|logo.png|login|signup).*)'],
};
