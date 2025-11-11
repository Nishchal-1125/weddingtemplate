import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

// Simple JWT verification without crypto module (Edge runtime compatible)
function verifyTokenInMiddleware(token: string): { userId: string } | null {
  try {
    console.log('Middleware verifying token:', token.substring(0, 20) + '...');
    
    // Split JWT token
    const parts = token.split('.');
    if (parts.length !== 3) {
      console.log('Invalid token format');
      return null;
    }

    // Decode payload (without signature verification for now)
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    console.log('Token payload:', payload);
    
    // Check expiration
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      console.log('Token expired');
      return null;
    }
    
    console.log('Token verified successfully, userId:', payload.userId);
    return { userId: payload.userId };
  } catch (error) {
    console.log('Token verification failed:', error);
    return null;
  }
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const pathname = request.nextUrl.pathname;
  
  console.log('Middleware:', { pathname, hasToken: !!token });

  // Protected routes
  const isProtectedRoute = pathname.startsWith('/dashboard') || 
                           pathname.startsWith('/edit/') ||
                           pathname.startsWith('/api/user/') ||
                           pathname.startsWith('/api/templates/');

  // Auth routes (redirect if already logged in)
  const isAuthRoute = pathname.startsWith('/login') || 
                      pathname.startsWith('/signup');

  if (isProtectedRoute) {
    if (!token) {
      console.log('No token, redirecting to login');
      // Redirect to login if no token
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Verify token
    const decoded = verifyTokenInMiddleware(token);
    if (!decoded) {
      console.log('Invalid token, redirecting to login');
      // Invalid token, redirect to login
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('auth-token');
      return response;
    }

    console.log('Valid token, allowing access to protected route');
    // Add user ID to headers for API routes
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', decoded.userId);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  if (isAuthRoute && token) {
    // Verify token and redirect to dashboard if valid
    const decoded = verifyTokenInMiddleware(token);
    if (decoded) {
      console.log('Already logged in, redirecting to dashboard');
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } else {
      console.log('Invalid token on auth route, clearing cookie');
      const response = NextResponse.next();
      response.cookies.delete('auth-token');
      return response;
    }
  }

  console.log('Allowing normal navigation');
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/edit/:path*',
    '/login',
    '/signup',
    '/api/user/:path*',
    '/api/templates/:path*',
  ],
};