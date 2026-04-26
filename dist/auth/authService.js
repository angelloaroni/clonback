"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registrar = exports.login = exports.compararContrasena = exports.hashearContrasena = exports.verificarToken = exports.generarToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma_1 = require("../generated/prisma");
const prisma = new prisma_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "tu-clave-super-secreta-2024-cambiar-en-produccion";
const JWT_EXPIRATION = "24h"; // Token válido por 24 horas
/**
 * Genera un JWT token para un usuario
 */
const generarToken = (usuario) => {
    return jsonwebtoken_1.default.sign(usuario, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};
exports.generarToken = generarToken;
/**
 * Verifica y decodifica un JWT token
 */
const verificarToken = (token) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        return decoded;
    }
    catch (error) {
        console.error("Error al verificar token:", error);
        return null;
    }
};
exports.verificarToken = verificarToken;
/**
 * Hashea una contraseña usando bcrypt
 */
const hashearContrasena = async (contrasena) => {
    const saltRounds = 10;
    return await bcrypt_1.default.hash(contrasena, saltRounds);
};
exports.hashearContrasena = hashearContrasena;
/**
 * Compara una contraseña con su hash
 */
const compararContrasena = async (contrasena, hash) => {
    return await bcrypt_1.default.compare(contrasena, hash);
};
exports.compararContrasena = compararContrasena;
/**
 * Login: Valida credenciales y retorna token
 */
const login = async (nombreUsuario, contrasena) => {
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
        });
        if (!usuario) {
            return { success: false, message: "Usuario no encontrado" };
        }
        // Comparar contraseña
        const contrasenaValida = await (0, exports.compararContrasena)(contrasena, usuario.contrasena || "");
        if (!contrasenaValida) {
            return { success: false, message: `Contraseña incorrecta ${usuario.contrasena} / ${contrasena}` };
        }
        // Generar token
        const token = (0, exports.generarToken)({
            id_usuario: usuario.id_usuario,
            codigo_usuario: usuario.codigo_usuario || "",
            dni_usuario: usuario.dni_usuario || "",
            nombre_completo: usuario.nombre_completo || ""
        });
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
        };
    }
    catch (error) {
        console.error("Error en login:", error);
        return { success: false, message: "Error en el servidor" };
    }
};
exports.login = login;
/**
 * Registro: Crea un nuevo usuario con contraseña hasheada
 */
const registrar = async (nombre_completo, dni_usuario, id_eps, contrasena, cargo_usuario = "Inspector") => {
    try {
        // Verificar si el usuario ya existe
        const usuarioExistente = await prisma.usuario.findFirst({
            where: { dni_usuario }
        });
        if (usuarioExistente) {
            return { success: false, message: "El usuario ya existe" };
        }
        // Hashear contraseña
        const contrasenaHash = await (0, exports.hashearContrasena)(contrasena);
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
        });
        // Generar token
        const token = (0, exports.generarToken)({
            id_usuario: usuarioNuevo.id_usuario,
            codigo_usuario: usuarioNuevo.codigo_usuario || "",
            dni_usuario: usuarioNuevo.dni_usuario || "",
            nombre_completo: usuarioNuevo.nombre_completo || ""
        });
        return {
            success: true,
            message: "Usuario registrado exitosamente",
            token,
            usuario: usuarioNuevo
        };
    }
    catch (error) {
        console.error("Error en registro:", error);
        return { success: false, message: "Error en el servidor" };
    }
};
exports.registrar = registrar;
//# sourceMappingURL=authService.js.map