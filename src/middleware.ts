import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/** Rotas que exigem sessão ativa. */
const PROTECTED = ['/quizzes', '/settings']

/** Rotas de autenticação — quem já está logado não deve ficar nelas. */
const AUTH_ROUTES = ['/login', '/register']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtected = PROTECTED.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  const isAuthRoute = AUTH_ROUTES.some((p) => pathname === p || pathname.startsWith(`${p}/`))

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Sem variáveis configuradas o app não tem como autenticar ninguém. Em vez de
  // derrubar o site inteiro com erro 500, mandamos para o login, que mostra o
  // aviso de configuração pendente.
  if (!url || !anonKey) {
    if (isProtected) {
      const to = request.nextUrl.clone()
      to.pathname = '/login'
      to.search = '?setup=1'
      return NextResponse.redirect(to)
    }
    return NextResponse.next()
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value)
        }
        response = NextResponse.next({ request })
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options)
        }
      },
    },
  })

  // getUser() revalida o token no servidor — não confie em getSession() aqui.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (isProtected && !user) {
    const to = request.nextUrl.clone()
    to.pathname = '/login'
    to.search = `?next=${encodeURIComponent(pathname)}`
    return NextResponse.redirect(to)
  }

  if (isAuthRoute && user) {
    const to = request.nextUrl.clone()
    to.pathname = '/quizzes'
    to.search = ''
    return NextResponse.redirect(to)
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Tudo, menos estáticos, imagens do Next e a rota pública do quiz — o
     * visitante anônimo nunca deve passar por checagem de sessão.
     */
    '/((?!_next/static|_next/image|favicon.ico|q/|api/quiz/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
