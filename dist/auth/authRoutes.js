"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authService_1 = require("./authService");
const router = (0, express_1.Router)();
/**
 * POST /auth/login
 * Inicia sesión con nombre de usuario y contraseña
 *
 * Body:
 * {
 *   "nombreUsuario": "Juan Pérez",
 *   "contrasena": "miContraseña123"
 * }
 */
router.post("/login", async (req, res) => {
    try {
        const { nombreUsuario, contrasena } = req.body;
        // Validar que los campos requeridos estén presentes
        if (!nombreUsuario || !contrasena) {
            return res.status(400).json({
                status: 400,
                message: "Nombre de usuario y contraseña son requeridos",
                type: "MISSING_FIELDS"
            });
        }
        // Hacer login
        const resultado = await (0, authService_1.login)(nombreUsuario, contrasena);
        if (!resultado.success) {
            return res.status(401).json({
                status: 401,
                message: resultado.message,
                type: "LOGIN_FAILED"
            });
        }
        return res.status(200).json({
            status: 200,
            message: resultado.message,
            data: {
                token: resultado.token,
                usuario: resultado.usuario
            }
        });
    }
    catch (error) {
        console.error("Error en login:", error);
        return res.status(500).json({
            status: 500,
            message: "Error en el servidor"
        });
    }
});
/**
 * POST /auth/registro
 * Registra un nuevo usuario
 *
 * Body:
 * {
 *   "nombre_completo": "Juan Pérez",
 *   "dni_usuario": "12345678",
 *   "id_eps": 1,
 *   "contrasena": "miContraseña123",
 *   "cargo_usuario": "Inspector"
 * }
 */
router.post("/registro", async (req, res) => {
    try {
        const { nombre_completo, dni_usuario, id_eps, contrasena, cargo_usuario } = req.body;
        // Validar campos requeridos
        if (!nombre_completo || !dni_usuario || !id_eps || !contrasena) {
            return res.status(400).json({
                status: 400,
                message: "nombre_completo, dni_usuario, id_eps y contrasena son requeridos",
                type: "MISSING_FIELDS"
            });
        }
        // Validar longitud mínima de contraseña
        if (contrasena.length < 6) {
            return res.status(400).json({
                status: 400,
                message: "La contraseña debe tener al menos 6 caracteres",
                type: "WEAK_PASSWORD"
            });
        }
        // Registrar usuario
        const resultado = await (0, authService_1.registrar)(nombre_completo, dni_usuario, id_eps, contrasena, cargo_usuario || "Inspector");
        if (!resultado.success) {
            return res.status(400).json({
                status: 400,
                message: resultado.message,
                type: "REGISTRATION_FAILED"
            });
        }
        return res.status(201).json({
            status: 201,
            message: resultado.message,
            data: {
                token: resultado.token,
                usuario: resultado.usuario
            }
        });
    }
    catch (error) {
        console.error("Error en registro:", error);
        return res.status(500).json({
            status: 500,
            message: "Error en el servidor"
        });
    }
});
/**
 * GET /auth/me
 * Obtiene la información del usuario autenticado
 * Requiere: Header Authorization con Bearer token
 */
router.get("/me", (req, res) => {
    try {
        const usuario = req.usuario;
        if (!usuario) {
            return res.status(401).json({
                status: 401,
                message: "No autorizado"
            });
        }
        return res.status(200).json({
            status: 200,
            message: "Información del usuario",
            data: usuario
        });
    }
    catch (error) {
        console.error("Error en /me:", error);
        return res.status(500).json({
            status: 500,
            message: "Error en el servidor"
        });
    }
});
exports.default = router;
//# sourceMappingURL=authRoutes.js.map