import { NextRequest } from 'next/server';
import { authMiddleware } from './app/core/middleware/auth';
import { managedRedirect } from './app/core/middleware/redirects';

export async function middleware(request: NextRequest) {
    const redirect = await managedRedirect(request);
    if (redirect) return redirect;

    return authMiddleware(request);
}

export const config = {
    matcher: [
        '/((?!api|_next|blog-media/|signout|favicon\\.ico|robots\\.txt|llms\\.txt|sitemap\\.xml|manifest\\.json|.*\\.(?:png|jpg|jpeg|svg|webp|gif|woff|woff2|ttf|eot|json|webmanifest)).*)'
    ]
};
