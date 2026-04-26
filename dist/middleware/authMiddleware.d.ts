import { Response, NextFunction } from "express";
import { AuthRequest } from "../types";
/**
 * Middleware para verificar JWT token
 * Extrae el token del header Authorization: Bearer <token>
 * Si es válido, agrega la información del usuario a req.usuario
 */
export declare const authMiddleware: (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
/**
 * Middleware opcional: permite continuar sin token pero agrega la info si es válida
 */
export declare const authMiddlewareOpcional: (req: AuthRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=authMiddleware.d.ts.map