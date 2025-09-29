"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.middleware = middleware;
const server_1 = require("next/server");
const PROTECTED_PATHS = ['/products'];
function middleware(req) {
    const token = req.cookies.get('accessToken')?.value;
    const { pathname } = req.nextUrl;
    const isProtected = PROTECTED_PATHS.some((p) => pathname.startsWith(p));
    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');
    if (isProtected && !token) {
        const url = new URL('/login', req.url);
        url.searchParams.set('redirect', pathname);
        return server_1.NextResponse.redirect(url);
    }
    if (isAuthPage && token) {
        return server_1.NextResponse.redirect(new URL('/products', req.url));
    }
    return server_1.NextResponse.next();
}
exports.config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)']
};
//# sourceMappingURL=middleware.js.map