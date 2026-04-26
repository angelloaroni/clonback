import { Response, NextFunction } from "express"
import { AuthRequest } from "../types"
import { verificarToken } from "../auth/authService"

/**
 * Middleware para verificar JWT token
 * Extrae el token del header Authorization: Bearer <token>
 * Si es válido, agrega la información del usuario a req.usuario
 */
export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        // Obtener token del header Authorization
        const header = req.headers.authorization

        if (!header) {
            return res.status(401).json({
                status: 401,
                message: "No autorizado: Token requerido",
                type: "NO_TOKEN"
            })
        }

        // Verificar que el header tenga formato "Bearer <token>"
        if (!header.startsWith("Bearer ")) {
            return res.status(401).json({
                status: 401,
                message: "Formato de token inválido. Use: Bearer <token>",
                type: "INVALID_FORMAT"
            })
        }

        // Extraer token
        const token = header.substring(7)

        // Verificar token
        const decoded = verificarToken(token)

        if (!decoded) {
            return res.status(401).json({
                status: 401,
                message: "Token inválido o expirado",
                type: "INVALID_TOKEN"
            })
        }

        // Agregar información del usuario al request
        req.usuario = {
            id_usuario: decoded.id_usuario,
            codigo_usuario: decoded.codigo_usuario,
            dni_usuario: decoded.dni_usuario,
            nombre_completo: decoded.nombre_completo,
            id_eps: null,
            cargo_usuario: null
        }

        next()
    } catch (error) {
        console.error("Error en authMiddleware:", error)
        return res.status(500).json({
            status: 500,
            message: "Error al verificar autenticación"
        })
    }
}

/**
 * Middleware opcional: permite continuar sin token pero agrega la info si es válida
 */
export const authMiddlewareOpcional = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization

        if (header && header.startsWith("Bearer ")) {
            const token = header.substring(7)
            const decoded = verificarToken(token)
            
            if (decoded) {
                req.usuario = {
                    id_usuario: decoded.id_usuario,
                    codigo_usuario: decoded.codigo_usuario,
                    dni_usuario: decoded.dni_usuario,
                    nombre_completo: decoded.nombre_completo,
                    id_eps: null,
                    cargo_usuario: null
                }
            }
        }

        next()
    } catch (error) {
        console.error("Error en authMiddlewareOpcional:", error)
        next()
    }
}
