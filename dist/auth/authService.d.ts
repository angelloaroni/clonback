import { JWTPayload } from "../types";
/**
 * Genera un JWT token para un usuario
 */
export declare const generarToken: (usuario: JWTPayload) => string;
/**
 * Verifica y decodifica un JWT token
 */
export declare const verificarToken: (token: string) => JWTPayload | null;
/**
 * Hashea una contraseña usando bcrypt
 */
export declare const hashearContrasena: (contrasena: string) => Promise<string>;
/**
 * Compara una contraseña con su hash
 */
export declare const compararContrasena: (contrasena: string, hash: string) => Promise<boolean>;
/**
 * Login: Valida credenciales y retorna token
 */
export declare const login: (nombreUsuario: string, contrasena: string) => Promise<{
    success: boolean;
    message: string;
    token?: undefined;
    usuario?: undefined;
} | {
    success: boolean;
    message: string;
    token: string;
    usuario: {
        id_usuario: number;
        codigo_usuario: string | null;
        dni_usuario: string | null;
        nombre_completo: string | null;
        id_eps: number | null;
        cargo_usuario: string | null;
    };
}>;
/**
 * Registro: Crea un nuevo usuario con contraseña hasheada
 */
export declare const registrar: (nombre_completo: string, dni_usuario: string, id_eps: number, contrasena: string, cargo_usuario?: string) => Promise<{
    success: boolean;
    message: string;
    token?: undefined;
    usuario?: undefined;
} | {
    success: boolean;
    message: string;
    token: string;
    usuario: {
        id_usuario: number;
        codigo_usuario: string | null;
        dni_usuario: string | null;
        nombre_completo: string | null;
        id_eps: number | null;
        cargo_usuario: string | null;
    };
}>;
//# sourceMappingURL=authService.d.ts.map