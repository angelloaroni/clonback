import express, { Request, Response, NextFunction } from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser"
import cors from "cors"
import { PrismaClient } from "./generated/prisma"
import multer from "multer"
import fs from "fs"
import path from "path"
import { authMiddleware } from "./middleware/authMiddleware"
import authRoutes from "./auth/authRoutes"
import { AuthRequest } from "./types"
import { login } from "./auth/authService"
import { decryptionMiddleware, encryptionMiddleware } from "./middleware/encryptionMiddleware"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const prisma = new PrismaClient()

// ── Middleware de descifrado de peticiones (ANTES de bodyParser) ──────────────
app.use(bodyParser.text({ type: "text/plain" }))
app.use(decryptionMiddleware)

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

app.use(cors())
// ── Middleware de cifrado de respuestas ────────────────────────────────────────
app.use(encryptionMiddleware)

// ── RUTAS DE AUTENTICACIÓN (públicas) ──────────────────────────────────────────
app.use("/auth", authRoutes)

// ── Middleware de log para todas las peticiones POST ──────────────────────────
app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method === "POST") {
        console.log("1")
        console.log(`\n➡️  ${req.method} ${req.path}`)
        console.log(JSON.stringify(req.body, null, 2))
    }
    next()
})

// ── LOGIN (DEPRECATED - usar POST /auth/login en su lugar) ────────────────────
app.get("/api/login", async (req: Request, res: Response) => {
    try {
        const nombreUsuario = req.query.nombreUsuario as string
        const contrasena = req.query.DNI as string

        if (!nombreUsuario || !contrasena) {
            return res.status(400).json({
                status: 400,
                message: "Faltan datos: nombreUsuario y DNI son requeridos"
            })
        }

        // Usar la función de login del authService
        const resultado = await login(nombreUsuario, contrasena)

        if (!resultado.success) {
            return res.status(401).json({
                status: 401,
                message: resultado.message
            })
        }

        // Devolver respuesta compatible con el formato anterior pero con JWT
        return res.status(200).json({
            status: 200,
            message: "Información correcta",
            data: {
                ...resultado.usuario,
                token: resultado.token // Agregar el token JWT
            }
        })

    } catch (error) {
        console.error("Error en login:", error)
        return res.status(500).json({
            status: 500,
            message: "Error al iniciar sesión"
        })
    }
})

// ── UPLOAD DE FOTOS ───────────────────────────────────────────────────────────
const carpetaDestino = process.env.CARPETA_FOTOS || "C:\\Fotos_app"
if (!fs.existsSync(carpetaDestino)) {
    fs.mkdirSync(carpetaDestino, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, carpetaDestino) },
    filename: (req, file, cb) => { cb(null, file.originalname) }
})

const upload = multer({ storage })

// ── UPLOAD DE FOTOS (requiere autenticación) ──────────────────────────────────
app.post(
    "/api/upload",
    authMiddleware,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            if (req.is("text/plain")) {
                const body = req.body as any

                if (!body || typeof body !== "object") {
                    return res.status(400).json({
                        status: 400,
                        message: "Body no válido para upload cifrado",
                        type: "INVALID_UPLOAD_PAYLOAD"
                    })
                }

                const fileName = body.fileName || body.name
                const fileData = body.fileData || body.data || body.fileBase64

                if (!fileName || !fileData) {
                    return res.status(400).json({
                        status: 400,
                        message: "Faltan fileName o fileData en el payload cifrado",
                        type: "MISSING_UPLOAD_FIELDS"
                    })
                }

                const buffer = Buffer.from(fileData, "base64")
                const filePath = path.join(carpetaDestino, fileName)

                await fs.promises.writeFile(filePath, buffer)
                console.log("Imagen guardada en PC (cifrada)", filePath)

                return res.status(200).json({
                    message: "Imagen guardada en PC",
                    url: `http://[IP_ADDRESS]/uploads/${fileName}`,
                    file: {
                        originalname: fileName,
                        filename: fileName,
                        path: filePath
                    }
                })
            }

            next()
        } catch (error) {
            console.error("Error en upload cifrado:", error)
            return res.status(500).json({ error: "Error al subir imagen cifrada" })
        }
    },
    upload.single("foto"),
    (req: AuthRequest, res: Response) => {
        try {
            console.log("Imagen guardada en PC", carpetaDestino)

            return res.status(200).json({
                message: "Imagen guardada en PC", url: `http://[IP_ADDRESS]/uploads/${req.file?.filename}`,
                file: req.file
            })
        } catch (error) {
            console.log("Error al subir imagen:", error)
            console.error(error)
            return res.status(500).json({ error: "Error al subir imagen" })
        }
    }
)

// ── INFORMACIÓN DE CATÁLOGOS (requiere autenticación) ──────────────────────────
app.get("/api/informacionFicha", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const id_eps = Number(req.query.id_eps)

        const [
            condicionPredio,
            actividadPredio,
            ubicacionConexionAgua,
            situacionConexionAgua,
            lugarConexion,
            datosConexionImpedimentos,
            ubicacionConexionDesague,
            usoDesague
        ] = await Promise.all([
            prisma.tipo_predio.findMany({
                where: { tipoPredioEps: { some: { id_eps } } },
                select: { id_tPredio: true, nombre_tPredio: true }
            }),
            prisma.actividad_del_predio.findMany({
                where: { actividadDelPredioEps: { some: { id_eps } } },
                select: { id_acPredio: true, nombre_acPredio: true }
            }),
            prisma.ubicacion_conexion.findMany({
                where: { ubicacionConexionEps: { some: { id_eps } } },
                select: { id_Uconexion: true, nombre_Uconexion: true }
            }),
            prisma.situacion_conexion.findMany({
                where: { situacionConexionEps: { some: { id_eps } } },
                select: { id_Sconexion: true, nombre_Sconexion: true }
            }),
            prisma.lugar_conexion.findMany({
                where: { lugarConexionEps: { some: { id_eps } } },
                select: { id_Lconexion: true, nombre_Lconexion: true }
            }),
            prisma.datos_conexion_impedimentos.findMany({
                where: { datosConexionImpedimentosEps: { some: { id_eps } } },
                select: { id_Dconexion: true, nombre_Dconexion: true }
            }),
            prisma.ubicacion_conexion_desague.findMany({
                where: { ubicacionConexionDesagueEps: { some: { id_eps } } },
                select: { id_UCdesague: true, nombre_UCdesague: true }
            }),
            prisma.uso_desague.findMany({
                where: { usoDesagueEps: { some: { id_eps } } },
                select: { id_Udesague: true, nombre_Udesague: true }
            })
        ])

        return res.status(200).json({
            message: "Información enviada con éxito",
            data: {
                condicionPredio,
                actividadPredio,
                ubicacionConexionAgua,
                situacionConexionAgua,
                lugarConexion,
                datosConexionImpedimentos,
                ubicacionConexionDesague,
                usoDesague
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ error: "Error interno del servidor" })
    }
})

// ── CREAR FICHA (requiere autenticación) ───────────────────────────────────────
app.post("/api/fichas", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const {
            ficha,
            condicion_del_predio,
            georeferencia_predio,
            conexion_agua,
            inspeccion_desague,
            medidores,
            evidencias,
            otros
        } = req.body

        const nuevaFicha = await prisma.$transaction(async () => {

            const fichaCreada = await prisma.ficha.create({
                data: {
                    nombre_inspector: ficha.nombre_inspector,
                    id_inspector: ficha.id_inspector,
                    DNI_inspector: ficha.DNI_inspector,
                    firma_inspector: ficha.firma_inspector,
                    id_eps: ficha.id_eps,
                    id_suministro: ficha.id_suministro,
                    esCorrecto: true

                }
            })
            const idFicha = fichaCreada.id_ficha

            const geoPredio = await prisma.georeferencia_predio.create({
                data: {
                    latitud_predio: georeferencia_predio?.latitud_predio ?? null,
                    longitud_predio: georeferencia_predio?.longitud_predio ?? null,
                    id_eps: ficha.id_eps
                }
            })

            await prisma.condicion_del_predio.create({
                data: {
                    id_ficha: idFicha,
                    id_geoPredio: geoPredio.id_geoPredio,
                    id_tPredio: condicion_del_predio.id_tPredio ?? null,
                    predio_habitado: condicion_del_predio.predio_habitado ?? null,
                    id_acPredio: condicion_del_predio.id_acPredio ?? null,
                    id_eps: ficha.id_eps
                }
            })

            if (medidores && Array.isArray(medidores) && medidores.length > 0) {
                for (const medidor of medidores) {
                    await prisma.medidor_predio.create({
                        data: {
                            id_ficha: idFicha,
                            tipo_medidor: medidor.tipo_medidor ?? null,
                            numero_medidor: medidor.numero_medidor ?? null,
                            lectura_medidor: medidor.lectura_medidor ?? null,
                            id_eps: ficha.id_eps
                        }
                    })
                }
            }

            if (conexion_agua && Array.isArray(conexion_agua) && conexion_agua.length > 0) {
                for (const conexion of conexion_agua) {
                    let id_geoConexion = null
                    if (conexion.latitud_conexion != null && conexion.longitud_conexion != null) {
                        const geoConexion = await prisma.georeferencia_conexion.create({
                            data: {
                                latitud_conexion: conexion.latitud_conexion,
                                longitud_conexion: conexion.longitud_conexion,
                                id_eps: ficha.id_eps
                            }
                        })
                        id_geoConexion = geoConexion.id_geoConexion
                    }
                    await prisma.conexion_agua_predio.create({
                        data: {
                            id_ficha: idFicha,
                            id_Uconexion: conexion.id_Uconexion ?? null,
                            id_geoConexion: id_geoConexion,
                            id_Sconexion: conexion.id_Sconexion ?? null,
                            id_estado_caja: null,
                            id_Lconexion: conexion.id_Lconexion ?? null,
                            material_pista: conexion.material_pista ?? null,
                            material_vereda: conexion.material_vereda ?? null,
                            id_Dconexion: conexion.id_Dconexion ?? null,
                            id_eps: ficha.id_eps
                        }
                    })
                }
            }

            if (inspeccion_desague) {
                let id_geoDesague = null
                if (inspeccion_desague.latitud_desague != null && inspeccion_desague.longitud_desague != null) {
                    const geoDesague = await prisma.georreferencia_desague.create({
                        data: {
                            latitud_desague: inspeccion_desague.latitud_desague,
                            longitud_desague: inspeccion_desague.longitud_desague,
                            id_eps: ficha.id_eps
                        }
                    })
                    id_geoDesague = geoDesague.id_geoDesague
                }
                if (
                    inspeccion_desague.id_Cdesague != null ||
                    inspeccion_desague.id_UCdesague != null ||
                    inspeccion_desague.id_Udesague != null ||
                    id_geoDesague != null
                ) {
                    await prisma.inspeccion_desague.create({
                        data: {
                            id_ficha: idFicha,
                            id_Cdesague: inspeccion_desague.id_Cdesague ?? null,
                            id_UCdesague: inspeccion_desague.id_UCdesague ?? null,
                            id_geoDesague: id_geoDesague,
                            id_Udesague: inspeccion_desague.id_Udesague ?? null,
                            id_eps: ficha.id_eps
                        }
                    })
                }
            }

            if (evidencias && Array.isArray(evidencias) && evidencias.length > 0) {
                await prisma.evidencia.createMany({
                    data: evidencias.map((ev: { tipo_evidencia?: string; url_archivo?: string }) => ({
                        id_ficha: idFicha,
                        tipo_evidencia: ev.tipo_evidencia ?? null,
                        url_archivo: ev.url_archivo ?? null
                    }))
                })
            }

            if (otros && Array.isArray(otros) && otros.length > 0) {
                await prisma.otro.createMany({
                    data: otros.map((o: { tipo_otro: string; texto_otro: string }) => ({
                        id_ficha: idFicha,
                        tipo_otro: o.tipo_otro,
                        texto_otro: o.texto_otro
                    }))
                })
            }

            return fichaCreada
        })

        console.log("✅ Ficha creada correctamente con id:", nuevaFicha.id_ficha)
        return res.status(201).json({ message: "Ficha creada correctamente", data: nuevaFicha })

    } catch (error) {
        console.error("Error al crear la ficha:", error)
        return res.status(500).json({ error: "Error interno del servidor al crear la ficha" })
    }
})

// ── VERIFICADO (requiere autenticación) ────────────────────────────────────────
app.post("/api/verificado", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const { id_ficha, id_usuario, id_eps, informacion, aprobado } = req.body

        const verificado = await prisma.verificado.upsert({
            where: { id_ficha: id_ficha },
            update: {
                informacion: informacion ?? null,
                id_usuario: id_usuario,
                id_eps: id_eps
            },
            create: {
                id_ficha: id_ficha,
                id_usuario: id_usuario,
                id_eps: id_eps,
                informacion: informacion ?? null
            }
        })

        const estado = aprobado === true || aprobado === "true"

        await prisma.ficha.update({
            where: { id_ficha: id_ficha },
            data: { esCorrecto: estado }
        })

        res.status(200).json({ message: "Verificado creado correctamente", data: verificado })

    } catch (error) {
        console.error("Error al crear verificado:", error)
        res.status(500).json({ error: "Error interno del servidor al crear el verificado" })
    }
})

// ── OBTENER FICHAS PARA VERIFICADOR (requiere autenticación) ───────────────────
app.get("/api/fichas/verificador", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const id_usuario = Number(req.query.id_usuario)
        const id_eps = Number(req.query.id_eps)

        const fichasSinVerificar = await prisma.ficha.findMany({
            where: {
                id_eps: id_eps,
                esCorrecto: true,
                verificados: { none: {} }
            },
            select: {
                id_ficha: true,
                nombre_inspector: true,
                DNI_inspector: true,
                id_eps: true,
                condiciones_predio: {
                    select: {
                        predio_habitado: true,
                        id_acPredio: true,
                        tipo_predio: { select: { nombre_tPredio: true } },
                        actividad: { select: { nombre_acPredio: true } },
                        georef: { select: { latitud_predio: true, longitud_predio: true } }
                    }
                },
                conexiones_agua: {
                    select: {
                        material_pista: true,
                        material_vereda: true,
                        ubicacion: { select: { nombre_Uconexion: true } },
                        situacion: { select: { nombre_Sconexion: true } },
                        lugar: { select: { nombre_Lconexion: true } },
                        datos: { select: { nombre_Dconexion: true } },
                        georef: { select: { latitud_conexion: true, longitud_conexion: true } },
                        estado: { select: { caja: true, marco_tapa: true } }
                    }
                },
                inspecciones_desague: {
                    select: {
                        ubicacion: { select: { nombre_UCdesague: true } },
                        uso: { select: { nombre_Udesague: true } },
                        georef: { select: { latitud_desague: true, longitud_desague: true } },
                        estado: { select: { nombre_Cdesague: true } }
                    }
                },
                medidor_predio: {
                    select: {
                        id_medidorP: true,
                        tipo_medidor: true,
                        numero_medidor: true,
                        lectura_medidor: true
                    }
                }
            }
        })
        const fichasString = fichasSinVerificar.map(f => {
            const ficha: any = {
                id_ficha: String(f.id_ficha),
                nombre_inspector: f.nombre_inspector ?? "",
                DNI_inspector: f.DNI_inspector ?? ""
            }

            if (f.condiciones_predio.length > 0) {
                const c = f.condiciones_predio[0]!
                ficha.predio_habitado = String(c.predio_habitado)
                ficha.id_acPredio = String(c.id_acPredio)
                ficha.tipo_predio = c.tipo_predio?.nombre_tPredio ?? ""
                ficha.actividad = c.actividad?.nombre_acPredio ?? ""
                ficha.latitud_predio = c.georef?.latitud_predio?.toString() ?? ""
                ficha.longitud_predio = c.georef?.longitud_predio?.toString() ?? ""
            }

            if (f.conexiones_agua.length > 0) {
                const c = f.conexiones_agua[0]!
                ficha.material_pista = c.material_pista ?? ""
                ficha.material_vereda = c.material_vereda ?? ""
                ficha.ubicacion_conexion = c.ubicacion?.nombre_Uconexion ?? ""
                ficha.situacion_conexion = c.situacion?.nombre_Sconexion ?? ""
                ficha.lugar_conexion = c.lugar?.nombre_Lconexion ?? ""
                ficha.datos_conexion = c.datos?.nombre_Dconexion ?? ""
                ficha.latitud_conexion = c.georef?.latitud_conexion?.toString() ?? ""
                ficha.longitud_conexion = c.georef?.longitud_conexion?.toString() ?? ""
                ficha.caja = String(c.estado?.caja ?? "")
                ficha.marco_tapa = String(c.estado?.marco_tapa ?? "")
            }

            if (f.inspecciones_desague.length > 0) {
                const d = f.inspecciones_desague[0]!
                ficha.ubicacion_desague = d.ubicacion?.nombre_UCdesague ?? ""
                ficha.uso_desague = d.uso?.nombre_Udesague ?? ""
                ficha.latitud_desague = d.georef?.latitud_desague?.toString() ?? ""
                ficha.longitud_desague = d.georef?.longitud_desague?.toString() ?? ""
                ficha.estado_desague = d.estado?.nombre_Cdesague ?? ""
            }

            if (f.medidor_predio.length > 0) {
                const m = f.medidor_predio[0]!
                ficha.id_medidorP = String(m.id_medidorP)
                ficha.tipo_medidor = m.tipo_medidor ?? ""
                ficha.numero_medidor = m.numero_medidor ?? ""
                ficha.lectura_medidor = m.lectura_medidor?.toString() ?? ""
            }

            return ficha
        })

        return res.status(200).json({
            status: 200,
            message: `ficha(s) pendientes de verificación`,
            data: fichasString
        })

    } catch (error) {
        console.error("Error al obtener fichas para verificador:", error)
        return res.status(500).json({ error: "Error interno del servidor" })
    }
})

app.post("/api/fichas/test", authMiddleware, async (req: AuthRequest, res: Response) => {
    console.log("prueba de q el json esta llegando:", JSON.stringify(req.body, null, 2))
    return res.status(200).json({
        message: "Test OK - datos recibidos correctamente",
        camposRecibidos: Object.keys(req.body)
    })
})

// ── SUMINISTROS (requiere autenticación) ──────────────────────────────────────
app.get("/api/suministros_para_ficha", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const id_eps = Number(req.query.id_eps)
        const count = await prisma.suministro.count({
            where: { id_eps: id_eps }
        })

        const randomOffset = Math.floor(Math.random() * count)

        const suministros = await prisma.suministro.findMany({
            where: { id_eps: id_eps },
            skip: randomOffset,
            take: 10,
            select: {
                id_suministro: true,
                nombre_titular: true,
                direccion: true,
                lat_predio: true,
                lon_predio: true
            }
        })

        const suministrosMapeados = suministros.map(s => ({
            id_suministro: s.id_suministro,
            id_ruta: null,
            codigo_usuario: null,
            nombre_completo: s.nombre_titular ?? null,
            direccion: s.direccion ?? null,
            referencia_direccion: null,
            latitud_predio: s.lat_predio ? Number(s.lat_predio) : null,
            longitud_predio: s.lon_predio ? Number(s.lon_predio) : null
        }))

        return res.status(200).json({
            status: 200,
            message: `${suministrosMapeados.length} suministro(s) encontrado(s)`,
            data: suministrosMapeados
        })

    } catch (error) {
        console.error("Error al obtener suministros para ficha:", error)
        return res.status(500).json({ error: "Error interno del servidor" })
    }
})

app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`)
})
