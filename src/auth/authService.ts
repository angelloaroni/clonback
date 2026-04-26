import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { PrismaClient } from "../generated/prisma"
import { JWTPayload } from "../types"

const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET || "tu-clave-super-secreta-2024-cambiar-en-produccion"
const JWT_EXPIRATION = "24h" // Token válido por 24 horas

/**
 * Genera un JWT token para un usuario
 */
export const generarToken = (usuario: JWTPayload): string => {
    return jwt.sign(usuario, JWT_SECRET, { expiresIn: JWT_EXPIRATION })
}

/**
 * Verifica y decodifica un JWT token
 */
export const verificarToken = (token: string): JWTPayload | null => {
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload
        return decoded
    } catch (error) {
        console.error("Error al verificar token:", error)
        return null
    }
}

/**
 * Hashea una contraseña usando bcrypt
 */
export const hashearContrasena = async (contrasena: string): Promise<string> => {
    const saltRounds = 10
    return await bcrypt.hash(contrasena, saltRounds)
}

/**
 * Compara una contraseña con su hash
 */
export const compararContrasena = async (contrasena: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(contrasena, hash)
}

/**
 * Login: Valida credenciales y retorna token
 */
export const login = async (nombreUsuario: string, contrasena: string) => {
    try {
        const usuario = await prisma.usuario.findFirst({
            where: { nombre_completo: nombreUsuario },
            select: {
                id_usuario: true,
                codigo_usuario: true,
                dni_usuario: true,
                nombre_completo: true,
                id_eps: true,
                cargo_usuario: true,
                contrasena: true
            }
        })

        if (!usuario) {
            return { success: false, message: "Usuario no encontrado" }
        }

        // Comparar contraseña
        const contrasenaValida = await compararContrasena(
            contrasena,
            usuario.contrasena || ""
        )

        if (!contrasenaValida) {
            return { success: false, message: `Contraseña incorrecta ${usuario.contrasena} / ${contrasena}` }
        }

        // Generar token
        const token = generarToken({
            id_usuario: usuario.id_usuario,
            codigo_usuario: usuario.codigo_usuario || "",
            dni_usuario: usuario.dni_usuario || "",
            nombre_completo: usuario.nombre_completo || ""
        })

        return {
            success: true,
            message: "Login exitoso",
            token,
            usuario: {
                id_usuario: usuario.id_usuario,
                codigo_usuario: usuario.codigo_usuario,
                dni_usuario: usuario.dni_usuario,
                nombre_completo: usuario.nombre_completo,
                id_eps: usuario.id_eps,
                cargo_usuario: usuario.cargo_usuario
            }
        }
    } catch (error) {
        console.error("Error en login:", error)
        return { success: false, message: "Error en el servidor" }
    }
}

/**
 * Registro: Crea un nuevo usuario con contraseña hasheada
 */
export const registrar = async (
    nombre_completo: string,
    dni_usuario: string,
    id_eps: number,
    contrasena: string,
    cargo_usuario: string = "Inspector"
) => {
    try {
        // Verificar si el usuario ya existe
        const usuarioExistente = await prisma.usuario.findFirst({
            where: { dni_usuario }
        })

        if (usuarioExistente) {
            return { success: false, message: "El usuario ya existe" }
        }

        // Hashear contraseña
        const contrasenaHash = await hashearContrasena(contrasena)

        // Crear usuario
        const usuarioNuevo = await prisma.usuario.create({
            data: {
                nombre_completo,
                dni_usuario,
                id_eps,
                cargo_usuario,
                contrasena: contrasenaHash,
                codigo_usuario: `USR-${Date.now()}`
            },
            select: {
                id_usuario: true,
                codigo_usuario: true,
                dni_usuario: true,
                nombre_completo: true,
                id_eps: true,
                cargo_usuario: true
            }
        })

        // Generar token
        const token = generarToken({
            id_usuario: usuarioNuevo.id_usuario,
            codigo_usuario: usuarioNuevo.codigo_usuario || "",
            dni_usuario: usuarioNuevo.dni_usuario || "",
            nombre_completo: usuarioNuevo.nombre_completo || ""
        })

        return {
            success: true,
            message: "Usuario registrado exitosamente",
            token,
            usuario: usuarioNuevo
        }
    } catch (error) {
        console.error("Error en registro:", error)
        return { success: false, message: "Error en el servidor" }
    }
}
