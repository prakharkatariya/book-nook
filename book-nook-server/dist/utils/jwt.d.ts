export type JwtPayload = {
    sub: string;
    username: string;
    iat?: number;
    exp?: number;
};
export declare const signAccessToken: (payload: Omit<JwtPayload, "iat" | "exp">) => string;
export declare const verifyAccessToken: (token: string) => JwtPayload | null;
//# sourceMappingURL=jwt.d.ts.map