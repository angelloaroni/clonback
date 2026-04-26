import { Request, Response, NextFunction } from "express";
/**
 * Middleware para descifrar el body de las peticiones entrantes
 * Debe ejecutarse ANTES de bodyParser.json()
 */
export declare const decryptionMiddleware: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
/**
 * Middleware para cifrar las respuestas salientes
 * Debe ejecutarse AL FINAL de la cadena de middlewares
 */
export declare const encryptionMiddleware: (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=encryptionMiddleware.d.ts.map