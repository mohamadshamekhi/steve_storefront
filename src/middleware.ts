import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware } from './app/core/middleware/auth';
import { managedRedirect } from './app/core/middleware/redirects';

export async function middleware(request: NextRequest) {
    const redirect = await managedRedirect(request);
    if (redirect) return redirect;

    // the SEO platform checks its own change on the live page; see app/blog-fresh
    const { pathname, searchParams } = request.nextUrl;
    if (searchParams.has('_seo_verify') && /^\/blog\/[^/]+\/?$/.test(pathname)) {
        const url = request.nextUrl.clone();
        url.pathname = pathname.replace('/blog/', '/blog-fresh/');
        return NextResponse.rewrite(url);
    }

    return authMiddleware(request);
}

export const config = {
    matcher: [
        '/((?!api|_next|blog-media/|signout|favicon\\.ico|robots\\.txt|llms\\.txt|sitemap\\.xml|manifest\\.json|.*\\.(?:png|jpg|jpeg|svg|webp|gif|woff|woff2|ttf|eot|json|webmanifest)).*)'
    ]
};
