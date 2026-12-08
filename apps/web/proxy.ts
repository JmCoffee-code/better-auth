import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const protectedRoutes = ['/dashboard'];

    if(protectedRoutes.some(route => pathname.startsWith(route))) {
        const sessionCokie = request.cookies.get('better-auth.session_token');

        if( !sessionCokie ) {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};

// stop at 1:09:45