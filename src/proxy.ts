import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers() // you need to pass the headers object.
    })
    if (!session?.user) {
        return NextResponse.redirect(new URL('/signin', request.url))
    }

}

export const config = {
    matcher: [
        '/profile',
        '/categoryDetails/:path*',
        '/productdetails/:path*'
    ]
}