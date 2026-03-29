import express, { Request, Response, NextFunction } from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser"
import cors from "cors"
import { PrismaClient } from "./generated/prisma"
import multer from "multer"
import fs from "fs"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const prisma = new PrismaClient()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())

// ── Middleware de log para todas las peticiones POST ──────────────────────────
app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method === "POST") {
        console.log(`\n➡️  ${req.method} ${req.path}`)
        console.log(JSON.stringify(req.body, null, 2))
    }
    next()
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})

// ── LOGIN ─────────────────────────────────────────────────────────────────────
app.get("/api/login", async (req: Request, res: Response) => {
    try {
        const nombreUsuario = req.query.nombreUsuario as string
        const DNI           = req.query.DNI           as string

        if (!nombreUsuario || !DNI) {
            return res.status(400).send({ status: 400, message: "Faltan datos" })
        }

        const usuario = await prisma.usuario.findFirst({
            where: { contrasena: DNI, nombre_completo: nombreUsuario },
            select: {
                id_usuario:      true,
                codigo_usuario:  true,
                dni_usuario:     true,
                nombre_completo: true,
                id_eps:          true,
                cargo_usuario:   true,
                firma:           true,
                contrasena:      true
            }
        })

        if (!usuario) {
            return res.status(401).send({ status: 401, message: "Usuario o contraseña incorrectos" })
        }

        return res.send({ status: 200, message: "Información correcta", data: usuario })

    } catch (error) {
        console.error(error)
        return res.status(500).send({ status: 500, message: "Error al iniciar sesión" })
    }
})

// ── UPLOAD DE FOTOS ───────────────────────────────────────────────────────────
const carpetaDestino = process.env.CARPETA_FOTOS || "C:\\Fotos_app"
if (!fs.existsSync(carpetaDestino)) {
    fs.mkdirSync(carpetaDestino, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, carpetaDestino) },
    filename:    (req, file, cb) => { cb(null, file.originalname) }
})

const upload = multer({ storage })

app.post("/api/upload", upload.single("foto"), (req: Request, res: Response) => {
    try {
        return res.status(200).json({ message: "Imagen guardada en PC", file: req.file })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ error: "Error al subir imagen" })
    }
})

// ── INFORMACIÓN DE CATÁLOGOS ──────────────────────────────────────────────────
app.get("/api/informacionFicha", async (req: Request, res: Response) => {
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
                where:  { tipoPredioEps:  { some: { id_eps } } },
                select: { id_tPredio: true, nombre_tPredio: true }
            }),
            prisma.actividad_del_predio.findMany({
                where:  { actividadDelPredioEps: { some: { id_eps } } },
                select: { id_acPredio: true, nombre_acPredio: true }
            }),
            prisma.ubicacion_conexion.findMany({
                where:  { ubicacionConexionEps: { some: { id_eps } } },
                select: { id_Uconexion: true, nombre_Uconexion: true }
            }),
            prisma.situacion_conexion.findMany({
                where:  { situacionConexionEps: { some: { id_eps } } },
                select: { id_Sconexion: true, nombre_Sconexion: true }
            }),
            prisma.lugar_conexion.findMany({
                where:  { lugarConexionEps: { some: { id_eps } } },
                select: { id_Lconexion: true, nombre_Lconexion: true }
            }),
            prisma.datos_conexion_impedimentos.findMany({
                where:  { datosConexionImpedimentosEps: { some: { id_eps } } },
                select: { id_Dconexion: true, nombre_Dconexion: true }
            }),
            prisma.ubicacion_conexion_desague.findMany({
                where:  { ubicacionConexionDesagueEps: { some: { id_eps } } },
                select: { id_UCdesague: true, nombre_UCdesague: true }
            }),
            prisma.uso_desague.findMany({
                where:  { usoDesagueEps: { some: { id_eps } } },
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

// ── CREAR FICHA ───────────────────────────────────────────────────────────────
app.post("/api/fichas", async (req: Request, res: Response) => {
    try {
        const {
            ficha,
            condicion_del_predio,
            georeferencia_predio,
            conexion_agua,
            inspeccion_desague,
            medidores,
            evidencias
        } = req.body

        const nuevaFicha = await prisma.$transaction(async () => {

            const fichaCreada = await prisma.ficha.create({
                data: {
                    nombre_inspector: ficha.nombre_inspector,
                    id_inspector:     ficha.id_inspector,
                    DNI_inspector:    ficha.DNI_inspector,
                    firma_inspector:  ficha.firma_inspector,
                    id_eps:           ficha.id_eps,
                    id_suministro:    ficha.id_suministro,
                    esCorrecto:       true
                }
            })
            const idFicha = fichaCreada.id_ficha

            const geoPredio = await prisma.georeferencia_predio.create({
                data: {
                    latitud_predio:  georeferencia_predio?.latitud_predio  ?? null,
                    longitud_predio: georeferencia_predio?.longitud_predio ?? null,
                    id_eps:          ficha.id_eps
                }
            })

            await prisma.condicion_del_predio.create({
                data: {
                    id_ficha:        idFicha,
                    id_geoPredio:    geoPredio.id_geoPredio,
                    id_tPredio:      condicion_del_predio.id_tPredio      ?? null,
                    predio_habitado: condicion_del_predio.predio_habitado ?? null,
                    id_acPredio:     condicion_del_predio.id_acPredio     ?? null,
                    id_eps:          ficha.id_eps
                }
            })

            if (medidores && Array.isArray(medidores) && medidores.length > 0) {
                for (const medidor of medidores) {
                    await prisma.medidor_predio.create({
                        data: {
                            id_ficha:        idFicha,
                            numero_medidor:  medidor.numero_medidor  ?? null,
                            lectura_medidor: medidor.lectura_medidor ?? null,
                            id_eps:          ficha.id_eps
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
                                latitud_conexion:  conexion.latitud_conexion,
                                longitud_conexion: conexion.longitud_conexion,
                                id_eps:            ficha.id_eps
                            }
                        })
                        id_geoConexion = geoConexion.id_geoConexion
                    }
                    await prisma.conexion_agua_predio.create({
                        data: {
                            id_ficha:        idFicha,
                            id_Uconexion:    conexion.id_Uconexion    ?? null,
                            id_geoConexion:  id_geoConexion,
                            id_Sconexion:    conexion.id_Sconexion    ?? null,
                            id_estado_caja:  null, // no se captura aún — evita FK violation
                            id_Lconexion:    conexion.id_Lconexion    ?? null,
                            material_pista:  conexion.material_pista  ?? null,
                            material_vereda: conexion.material_vereda ?? null,
                            id_Dconexion:    conexion.id_Dconexion    ?? null,
                            id_eps:          ficha.id_eps
                        }
                    })
                }
            }

            if (inspeccion_desague) {
                let id_geoDesague = null
                if (inspeccion_desague.latitud_desague != null && inspeccion_desague.longitud_desague != null) {
                    const geoDesague = await prisma.georreferencia_desague.create({
                        data: {
                            latitud_desague:  inspeccion_desague.latitud_desague,
                            longitud_desague: inspeccion_desague.longitud_desague,
                            id_eps:           ficha.id_eps
                        }
                    })
                    id_geoDesague = geoDesague.id_geoDesague
                }
                if (
                    inspeccion_desague.id_Cdesague  != null ||
                    inspeccion_desague.id_UCdesague != null ||
                    inspeccion_desague.id_Udesague  != null ||
                    id_geoDesague                   != null
                ) {
                    await prisma.inspeccion_desague.create({
                        data: {
                            id_ficha:      idFicha,
                            id_Cdesague:   inspeccion_desague.id_Cdesague  ?? null,
                            id_UCdesague:  inspeccion_desague.id_UCdesague ?? null,
                            id_geoDesague: id_geoDesague,
                            id_Udesague:   inspeccion_desague.id_Udesague  ?? null,
                            id_eps:        ficha.id_eps
                        }
                    })
                }
            }

            if (evidencias && Array.isArray(evidencias) && evidencias.length > 0) {
                await prisma.evidencia.createMany({
                    data: evidencias.map((foto: string) => ({
                        id_ficha:    idFicha,
                        url_archivo: foto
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

// ── VERIFICADO ────────────────────────────────────────────────────────────────
app.post("/api/verificado", async (req: Request, res: Response) => {
    try {
        const { id_ficha, id_usuario, id_eps, informacion, aprobado } = req.body

        const verificado = await prisma.verificado.create({
            data: {
                id_ficha:    id_ficha,
                id_usuario:  id_usuario,
                id_eps:      id_eps,
                informacion: informacion ?? null
            }
        })

        await prisma.ficha.update({
            where: { id_ficha: id_ficha },
            data:  { esCorrecto: aprobado === true }
        })

        res.status(200).json({ message: "Verificado creado correctamente", data: verificado })

    } catch (error) {
        console.error("Error al crear verificado:", error)
        res.status(500).json({ error: "Error interno del servidor al crear el verificado" })
    }
})

app.get("/api/fichas/verificador", async (req: Request, res: Response) => {
    try {
        const id_usuario = Number(req.query.id_usuario)
        const id_eps     = Number(req.query.id_eps)

        const fichasSinVerificar = await prisma.ficha.findMany({
            where: {
                id_eps:      id_eps,
                esCorrecto:  true,
                verificados: { none: {} }  // sin registro en tabla verificado
            },
            select: {
                id_ficha:         true,
                nombre_inspector: true,
                DNI_inspector:    true,
                id_eps:           true,
                condiciones_predio: {
                    select: {
                        id_tPredio:      true,
                        predio_habitado: true,
                        id_acPredio:     true,
                        tipo_predio:     { select: { nombre_tPredio:  true } },
                        actividad:       { select: { nombre_acPredio: true } }
                    }
                },
                conexiones_agua: {
                    select: {
                        id_Uconexion:      true,
                        id_Sconexion:      true,
                        id_Lconexion:      true,
                        id_Dconexion:      true,
                        material_pista:    true,
                        material_vereda:   true,
                        ubicacion: { select: { nombre_Uconexion: true } },
                        situacion: { select: { nombre_Sconexion: true } },
                        lugar:     { select: { nombre_Lconexion: true } },
                        datos:     { select: { nombre_Dconexion: true } }
                    }
                },
                inspecciones_desague: {
                    select: {
                        id_UCdesague: true,
                        id_Udesague:  true,
                        ubicacion:    { select: { nombre_UCdesague: true } },
                        uso:          { select: { nombre_Udesague:  true } }
                    }
                },
                medidor_predio: {
                    select: {
                        numero_medidor:  true,
                        lectura_medidor: true
                    }
                }
            }
        })

        const data = fichasSinVerificar.map(f => ({
            id_ficha:         f.id_ficha,
            nombre_inspector: f.nombre_inspector,
            DNI_inspector:    f.DNI_inspector,
            id_eps:           f.id_eps,
            condicion_predio: f.condiciones_predio[0] ? {
                id_tPredio:      f.condiciones_predio[0].id_tPredio,
                nombre_tPredio:  f.condiciones_predio[0].tipo_predio?.nombre_tPredio  ?? null,
                predio_habitado: f.condiciones_predio[0].predio_habitado,
                id_acPredio:     f.condiciones_predio[0].id_acPredio,
                nombre_acPredio: f.condiciones_predio[0].actividad?.nombre_acPredio   ?? null
            } : null,
            conexion_agua: f.conexiones_agua[0] ? {
                id_Uconexion:      f.conexiones_agua[0].id_Uconexion,
                nombre_Uconexion:  f.conexiones_agua[0].ubicacion?.nombre_Uconexion  ?? null,
                id_Sconexion:      f.conexiones_agua[0].id_Sconexion,
                nombre_Sconexion:  f.conexiones_agua[0].situacion?.nombre_Sconexion  ?? null,
                id_Lconexion:      f.conexiones_agua[0].id_Lconexion,
                nombre_Lconexion:  f.conexiones_agua[0].lugar?.nombre_Lconexion      ?? null,
                id_Dconexion:      f.conexiones_agua[0].id_Dconexion,
                nombre_Dconexion:  f.conexiones_agua[0].datos?.nombre_Dconexion      ?? null,
                material_pista:    f.conexiones_agua[0].material_pista,
                material_vereda:   f.conexiones_agua[0].material_vereda
            } : null,
            inspeccion_desague: f.inspecciones_desague[0] ? {
                id_UCdesague:     f.inspecciones_desague[0].id_UCdesague,
                nombre_UCdesague: f.inspecciones_desague[0].ubicacion?.nombre_UCdesague ?? null,
                id_Udesague:      f.inspecciones_desague[0].id_Udesague,
                nombre_Udesague:  f.inspecciones_desague[0].uso?.nombre_Udesague        ?? null
            } : null,
            medidor: f.medidor_predio[0] ? {
                numero_medidor:  f.medidor_predio[0].numero_medidor,
                lectura_medidor: f.medidor_predio[0].lectura_medidor
                    ? Number(f.medidor_predio[0].lectura_medidor)
                    : null
            } : null
        }))

        return res.status(200).json({
            status:  200,
            message: `${data.length} ficha(s) pendientes de verificación`,
            data
        })

    } catch (error) {
        console.error("Error al obtener fichas para verificador:", error)
        return res.status(500).json({ error: "Error interno del servidor" })
    }
})
//luego se puede quitar pero eto es nomas para mostrar q esta llegnado al bacjend
app.post("/api/fichas/test", async (req: Request, res: Response) => {
    console.log("prueba de q el json esta llegando:", JSON.stringify(req.body, null, 2))
    return res.status(200).json({
        message:         "Test OK - datos recibidos correctamente",
        camposRecibidos: Object.keys(req.body)
    })
})

app.get("/api/suministros_para_ficha", async (req: Request, res: Response) => {
    try {
        const id_eps = Number(req.query.id_eps)
        const count = await prisma.suministro.count({
            where: { id_eps: id_eps }
        });

        const randomOffset = Math.floor(Math.random() * count);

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
        });
        return res.status(200).json({
            status: 200,
            message: `${suministros.length} suministro(s) encontrado(s)`,
            data: suministros
        })

    }
    catch (error) {
        console.error("Error al obtener suministros para ficha:", error)
        return res.status(500).json({ error: "Error interno del servidor" })
    }
})


app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`)
})