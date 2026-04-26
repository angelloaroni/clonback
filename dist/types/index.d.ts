import { Request } from "express";
export interface AuthRequest extends Request {
    usuario?: {
        id_usuario: number;
        codigo_usuario: string | null;
        dni_usuario: string | null;
        nombre_completo: string | null;
        id_eps: number | null;
        cargo_usuario: string | null;
    };
}
export interface JWTPayload {
    id_usuario: number;
    dni_usuario: string;
    nombre_completo: string;
    codigo_usuario: string;
}
//# sourceMappingURL=index.d.ts.map