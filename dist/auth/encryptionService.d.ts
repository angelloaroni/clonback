/**
 * Cifra un texto usando AES-256-CBC
 */
export declare const cifrarDatos: (text: string) => string;
/**
 * Descifra un texto cifrado con AES-256-CBC
 */
export declare const descifrarDatos: (encryptedText: string) => string;
/**
 * Verifica si un texto está cifrado (intenta descifrarlo)
 */
export declare const estaCifrado: (text: string) => boolean;
/**
 * Cifra un objeto JSON
 */
export declare const cifrarJSON: (obj: any) => string;
/**
 * Descifra y parsea un objeto JSON
 */
export declare const descifrarJSON: (encryptedText: string) => any;
//# sourceMappingURL=encryptionService.d.ts.map