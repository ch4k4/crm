import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if trying to access protected routes
  if (pathname.startsWith('/dashboard')) {
    // Check for Supabase auth cookies
    const hasAuthCookie = request.cookies.getAll().some(
      (cookie) => cookie.name.includes('sb-') && cookie.name.includes('-auth-token')
    )

    if (!hasAuthCookie) {
      const loginUrl = new URL('/auth/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Redirect authenticated users away from auth pages
  if (pathname.startsWith('/auth/login') || pathname.startsWith('/auth/signup')) {
    const hasAuthCookie = request.cookies.getAll().some(
      (cookie) => cookie.name.includes('sb-') && cookie.name.includes('-auth-token')
    )

    if (hasAuthCookie) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/auth/:path*',
  ],
}
