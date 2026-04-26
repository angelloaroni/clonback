"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.descifrarJSON = exports.cifrarJSON = exports.estaCifrado = exports.descifrarDatos = exports.cifrarDatos = void 0;
const crypto_1 = __importDefault(require("crypto"));
// Clave secreta para cifrado (debe ser de 32 bytes para AES-256)
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "tu-clave-secreta-de-32-caracteres-para-cifrado";
const ALGORITHM = "aes-256-cbc";
const IV_LENGTH = 16; // Para AES, el IV debe ser de 16 bytes
/**
 * Cifra un texto usando AES-256-CBC
 */
const cifrarDatos = (text) => {
    try {
        // Generar un IV aleatorio
        const iv = crypto_1.default.randomBytes(IV_LENGTH);
        const key = Buffer.from(ENCRYPTION_KEY.padEnd(32, '0').substring(0, 32));
        // Crear cipher con IV
        const cipher = crypto_1.default.createCipheriv(ALGORITHM, key, iv);
        // Cifrar los datos
        let encrypted = cipher.update(text, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        // Combinar IV y datos cifrados (IV primero, luego datos)
        const ivHex = iv.toString('hex');
        const result = ivHex + encrypted;
        return result;
    }
    catch (error) {
        console.error("Error al cifrar datos:", error);
        throw new Error("Error al cifrar datos");
    }
};
exports.cifrarDatos = cifrarDatos;
/**
 * Descifra un texto cifrado con AES-256-CBC
 */
const descifrarDatos = (encryptedText) => {
    try {
        // Extraer IV (primeros 32 caracteres hex = 16 bytes)
        const ivHex = encryptedText.substring(0, 32);
        const encrypted = encryptedText.substring(32);
        // Convertir IV de hex a bytes
        const iv = Buffer.from(ivHex, 'hex');
        const key = Buffer.from(ENCRYPTION_KEY.padEnd(32, '0').substring(0, 32));
        // Crear decipher con IV
        const decipher = crypto_1.default.createDecipheriv(ALGORITHM, key, iv);
        // Descifrar los datos
        let decrypted = decipher.update(encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        console.log("✅ Datos descifrados correctamente");
        return decrypted;
    }
    catch (error) {
        console.error("Error al descifrar datos:", error);
        throw new Error("Error al descifrar datos");
    }
};
exports.descifrarDatos = descifrarDatos;
/**
 * Verifica si un texto está cifrado (intenta descifrarlo)
 */
const estaCifrado = (text) => {
    try {
        (0, exports.descifrarDatos)(text);
        return true;
    }
    catch {
        return false;
    }
};
exports.estaCifrado = estaCifrado;
/**
 * Cifra un objeto JSON
 */
const cifrarJSON = (obj) => {
    const jsonString = JSON.stringify(obj);
    return (0, exports.cifrarDatos)(jsonString);
};
exports.cifrarJSON = cifrarJSON;
/**
 * Descifra y parsea un objeto JSON
 */
const descifrarJSON = (encryptedText) => {
    const jsonString = (0, exports.descifrarDatos)(encryptedText);
    return JSON.parse(jsonString);
};
exports.descifrarJSON = descifrarJSON;
//# sourceMappingURL=encryptionService.js.map