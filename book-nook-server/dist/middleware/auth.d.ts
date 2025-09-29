import { Request, Response, NextFunction } from 'express';
export type AuthRequest = Request & {
    user?: {
        sub: string;
        username: string;
    };
};
export declare const requireAuth: (req: AuthRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.d.ts.map