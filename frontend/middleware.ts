import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Routes that don't require authentication
const publicRoutes = ['/', '/login', '/cadastro']

// Routes for companies only
const companyRoutes = ['/empresa']

// Routes for candidates only
const candidateRoutes = ['/candidato']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Skip middleware for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') // static files
  ) {
    return NextResponse.next()
  }

  // Get user data from cookie (we'll use localStorage data synced to a cookie)
  const userCookie = request.cookies.get('talentmatch_user')
  const user = userCookie ? JSON.parse(userCookie.value) : null

  // Allow public routes
  if (publicRoutes.some(route => pathname === route)) {
    // If user is logged in and tries to access auth pages, redirect to dashboard
    if (user && (pathname === '/login' || pathname === '/cadastro')) {
      const redirectUrl = user.tipo === 'company' ? '/empresa/swipe' : '/candidato/feed'
      return NextResponse.redirect(new URL(redirectUrl, request.url))
    }
    return NextResponse.next()
  }

  // Check if user is authenticated for protected routes
  if (!user) {
    // Save the intended destination
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Check route access based on user type
  const isCompanyRoute = companyRoutes.some(route => pathname.startsWith(route))
  const isCandidateRoute = candidateRoutes.some(route => pathname.startsWith(route))

  // Company trying to access candidate routes
  if (isCandidateRoute && user.tipo === 'company') {
    return NextResponse.redirect(new URL('/empresa/swipe', request.url))
  }

  // Candidate trying to access company routes
  if (isCompanyRoute && user.tipo === 'candidate') {
    return NextResponse.redirect(new URL('/candidato/feed', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api).*)',
  ],
}
