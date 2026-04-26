"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encryptionMiddleware = exports.decryptionMiddleware = void 0;
const encryptionService_1 = require("../auth/encryptionService");
/**
 * Middleware para descifrar el body de las peticiones entrantes
 * Debe ejecutarse ANTES de bodyParser.json()
 */
const decryptionMiddleware = (req, res, next) => {
    try {
        // Log para todas las peticiones
        console.log(`📨 [Middleware Descifrado] ${req.method} ${req.path}`);
        console.log(`   Content-Type: ${req.headers['content-type']}`);
        console.log(`   Body type: ${typeof req.body}`);
        // Solo procesar si hay body y es string (posiblemente cifrado)
        if (req.body && typeof req.body === 'string' && req.body.length > 0) {
            console.log(`   Body es string, verificando si está cifrado...`);
            // Verificar si el body está cifrado
            if ((0, encryptionService_1.estaCifrado)(req.body)) {
                console.log("🔓 Descifrando body de petición:", req.path);
                const decryptedBody = (0, encryptionService_1.descifrarDatos)(req.body);
                req.body = JSON.parse(decryptedBody);
                console.log("✅ Body descifrado:", JSON.stringify(req.body, null, 2));
            }
            else {
                console.log("   Body es string pero NO está cifrado");
            }
        }
        else if (req.body) {
            console.log(`   Body no es string (probablemente ya fue parseado)`);
        }
        else {
            console.log(`   Sin body en la petición`);
        }
        // También verificar headers cifrados si es necesario
        if (req.headers['x-encrypted-data']) {
            const encryptedHeader = req.headers['x-encrypted-data'];
            if ((0, encryptionService_1.estaCifrado)(encryptedHeader)) {
                const decryptedHeader = (0, encryptionService_1.descifrarDatos)(encryptedHeader);
                req.headers['x-decrypted-data'] = decryptedHeader;
            }
        }
        next();
    }
    catch (error) {
        console.error("❌ Error en decryptionMiddleware:", error);
        return res.status(400).json({
            status: 400,
            message: "Error al descifrar datos de la petición",
            type: "DECRYPTION_ERROR"
        });
    }
};
exports.decryptionMiddleware = decryptionMiddleware;
/**
 * Middleware para cifrar las respuestas salientes
 * Debe ejecutarse AL FINAL de la cadena de middlewares
 */
const encryptionMiddleware = (req, res, next) => {
    try {
        // Guardar la función original send
        const originalSend = res.send;
        const originalJson = res.json;
        // Verificar si el cliente solicita cifrado
        const clientWantsEncryption = req.headers['accept-encryption'] === 'true' ||
            req.headers['x-encrypt-response'] === 'true';
        if (clientWantsEncryption) {
            console.log("🔒 Cifrando respuesta para:", req.path);
            // Sobrescribir res.send
            res.send = function (body) {
                try {
                    if (typeof body === 'object') {
                        body = JSON.stringify(body);
                    }
                    const encryptedBody = (0, encryptionService_1.cifrarDatos)(body);
                    console.log("✅ Respuesta cifrada enviada", body);
                    // Enviar respuesta cifrada
                    return originalSend.call(this, encryptedBody);
                }
                catch (error) {
                    console.error("❌ Error al cifrar respuesta:", error);
                    return originalSend.call(this, JSON.stringify({
                        status: 500,
                        message: "Error al cifrar respuesta",
                        type: "ENCRYPTION_ERROR"
                    }));
                }
            };
            // Sobrescribir res.json
            res.json = function (body) {
                try {
                    const jsonString = JSON.stringify(body);
                    const encryptedBody = (0, encryptionService_1.cifrarDatos)(jsonString);
                    console.log("✅ Respuesta JSON cifrada enviada", body);
                    // Establecer header indicando que está cifrado
                    this.setHeader('content-type', 'text/plain');
                    this.setHeader('x-encrypted', 'true');
                    return originalSend.call(this, encryptedBody);
                }
                catch (error) {
                    console.error("❌ Error al cifrar respuesta JSON:", error);
                    return originalSend.call(this, JSON.stringify({
                        status: 500,
                        message: "Error al cifrar respuesta",
                        type: "ENCRYPTION_ERROR"
                    }));
                }
            };
        }
        next();
    }
    catch (error) {
        console.error("❌ Error en encryptionMiddleware:", error);
        next();
    }
};
exports.encryptionMiddleware = encryptionMiddleware;
//# sourceMappingURL=encryptionMiddleware.js.map