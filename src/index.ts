import express, { Request, Response, NextFunction } from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser"
import cors from "cors"
import { PrismaClient } from "./generated/prisma"
// IMPORTS CAMARA
import multer from "multer"
import path from "path"
import fs from "fs"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const prisma = new PrismaClient()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})

//todo esto es la parte del iniciar sesion, y la validacion de la información
app.get("/api/login", async (req: Request, res: Response) => {
    try {
        const nombreUsuario = req.query.nombreUsuario as string;
        const DNI = req.query.DNI as string;

        if (!nombreUsuario || !DNI) {
            return res.status(400).send({
                status: 400,
                message: "Faltan datos"
            });
        }

        const usuario = await prisma.usuario.findFirst({
            where: {
                contrasena: DNI,
                nombre_completo: nombreUsuario
            },
            select: {
                id_usuario: true,
                codigo_usuario: true,
                dni_usuario: true,
                nombre_completo: true,
                id_eps: true,
                cargo_usuario: true,
                firma: true,
                contrasena: true

            }
        });

        if (!usuario) {
            return res.status(401).send({
                status: 401,
                message: "Usuario o contraseña incorrectos"
            });
        }

        return res.send({
            status: 200,
            message: "Información correcta",
            data: usuario
        });

    } catch (error) {
        console.log(error);

        return res.status(500).send({
            status: 500,
            message: "Error al iniciar sesión"
        });
    }
});
// CAMBIOS CAMARA *******
const carpetaDestino = "D:/6 TRABAJO/EVIDENCIA"

if (!fs.existsSync(carpetaDestino)) {
    fs.mkdirSync(carpetaDestino, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, carpetaDestino)
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

const upload = multer({ storage: storage })

app.post("/api/upload", upload.single("foto"), (req: Request, res: Response) => {
    try {
        return res.status(200).json({
            message: "Imagen guardada en PC",
            file: req.file
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            error: "Error al subir imagen"
        })
    }
})

// ***************

app.get("/api/informacionFicha", async (req: Request, res: Response) => {
    try {
        const id_eps = Number(req.query.id_eps);

        const condicionPredio = await prisma.tipo_predio.findMany({
            where: {
                tipoPredioEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_tPredio: true,
                nombre_tPredio: true,
            }
        });

        const actividadPredio = await prisma.actividad_del_predio.findMany({
            where: {
                actividadDelPredioEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_acPredio: true,
                nombre_acPredio: true,
            }
        });

        const ubicacionConexionAgua = await prisma.ubicacion_conexion.findMany({
            where: {
                ubicacionConexionEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_Uconexion: true,
                nombre_Uconexion: true,
            }
        });

        const situacionConexionAgua = await prisma.situacion_conexion.findMany({
            where: {
                situacionConexionEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_Sconexion: true,
                nombre_Sconexion: true
            }
        });

        const lugarConexion = await prisma.lugar_conexion.findMany({
            where: {
                lugarConexionEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_Lconexion: true,
                nombre_Lconexion: true
            }
        });

        const datosConexionImpedimentos = await prisma.datos_conexion_impedimentos.findMany({
            where: {
                datosConexionImpedimentosEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_Dconexion: true,
                nombre_Dconexion: true
            }
        });

        const ubicacionConexionDesague = await prisma.ubicacion_conexion_desague.findMany({
            where: {
                ubicacionConexionDesagueEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_UCdesague: true,
                nombre_UCdesague: true
            }
        });

        const usoDesague = await prisma.uso_desague.findMany({
            where: {
                usoDesagueEps: {
                    some: {
                        id_eps: id_eps
                    }
                }
            },
            select: {
                id_Udesague: true,
                nombre_Udesague: true
            }
        });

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
        });

    } catch (error) {
        console.error("Error al obtener la información de la ficha:", error);
        return res.status(500).json({
            error: "Error interno del servidor"
        });
    }
});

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
            // 1. Crear Ficha
            const fichaCreada = await prisma.ficha.create({
                data: {
                    nombre_inspector: ficha.nombre_inspector,
                    id_inspector: ficha.id_inspector,
                    DNI_inspector: ficha.DNI_inspector,
                    firma_inspector: ficha.firma_inspector,
                    id_eps: ficha.id_eps,
                    esCorrecto: true
                }
            })
            const idFicha = fichaCreada.id_ficha;
            // 2. Crear georeferencia_predio
            const geoPredio = await prisma.georeferencia_predio.create({
                data: {
                    latitud_predio: georeferencia_predio.latitud_predio,
                    longitud_predio: georeferencia_predio.longitud_predio,
                    id_eps: ficha.id_eps
                }
            });

            const id_geoPredio = geoPredio.id_geoPredio;

            // 3. Relacionar condicion_del_predio
            const condicionPredio = await prisma.condicion_del_predio.create({
                data: {
                    id_ficha: idFicha,
                    id_geoPredio: id_geoPredio,
                    id_tPredio: condicion_del_predio.id_tPredio,
                    predio_habitado: condicion_del_predio.predio_habitado,
                    id_acPredio: condicion_del_predio.id_acPredio,
                    id_eps: ficha.id_eps
                }
            })
            // Guardar medidores si vienen en el array
            if (medidores && Array.isArray(medidores)) {
                for (const medidor of medidores) {
                    await prisma.medidor_predio.create({
                        data: {
                            id_ficha: idFicha,
                            numero_medidor: medidor.numero_medidor,
                            lectura_medidor: medidor.lectura_medidor,
                            id_eps: ficha.id_eps
                        }
                    })
                }
            }
            // 4. Guardar conexiones de agua si vienen en el array
            if (conexion_agua && Array.isArray(conexion_agua)) {
                for (const conexion of conexion_agua) {
                    let id_geoConexion = null;
                    // Si vienen coordenadas para esta conexión, crear la georeferencia_conexion
                    if (conexion.latitud_conexion !== undefined && conexion.longitud_conexion !== undefined) {
                        const geoConexion = await prisma.georeferencia_conexion.create({
                            data: {
                                latitud_conexion: conexion.latitud_conexion,
                                longitud_conexion: conexion.longitud_conexion,
                                id_eps: ficha.id_eps
                            }
                        });
                        id_geoConexion = geoConexion.id_geoConexion;
                    }
                    await prisma.conexion_agua_predio.create({
                        data: {
                            id_ficha: idFicha,
                            id_Uconexion: conexion.id_Uconexion,
                            id_geoConexion: id_geoConexion,
                            id_Sconexion: conexion.id_Sconexion,
                            id_estado_caja: conexion.id_estado_caja,
                            id_Lconexion: conexion.id_Lconexion,
                            material_pista: conexion.material_pista,
                            material_vereda: conexion.material_vereda,
                            id_Dconexion: conexion.id_Dconexion,
                            id_eps: ficha.id_eps
                        }
                    })
                }
            }
            // 5. Crear georreferencia_desague y registrar inspeccion_desague
            let id_geoDesague = null;
            if (inspeccion_desague.latitud_desague !== undefined && inspeccion_desague.longitud_desague !== undefined) {
                const geoDesague = await prisma.georreferencia_desague.create({
                    data: {
                        latitud_desague: inspeccion_desague.latitud_desague,
                        longitud_desague: inspeccion_desague.longitud_desague,
                        id_eps: ficha.id_eps
                    }
                });
                id_geoDesague = geoDesague.id_geoDesague;
            }
            // Crear la inspeccion_desague si hay al menos uno de los valores relacionados (o las coordenadas mismas)
            if (inspeccion_desague.id_Cdesague || inspeccion_desague.id_UCdesague || inspeccion_desague.id_Udesague || id_geoDesague) {
                await prisma.inspeccion_desague.create({
                    data: {
                        id_ficha: idFicha,
                        id_Cdesague: inspeccion_desague.id_Cdesague,
                        id_UCdesague: inspeccion_desague.id_UCdesague,
                        id_geoDesague: id_geoDesague,
                        id_Udesague: inspeccion_desague.id_Udesague,
                        id_eps: ficha.id_eps
                    }
                })
            }
            if (evidencias && evidencias.length > 0) {
                await prisma.evidencia.createMany({
                    data: evidencias.map((foto: string) => ({
                        id_ficha: idFicha,
                        url_archivo: foto,
                        id_eps: ficha.id_eps
                    }))
                })
            }
            return fichaCreada
        })
        return res.status(201).json({ message: "Ficha creada correctamente", data: nuevaFicha })
    } catch (error) {
        console.error("Error al crear la ficha:", error)
        return res.status(500).json({ error: "Error interno del servidor al crear la ficha" })
    }
})

app.post("/api/verificado", async (req: Request, res: Response) => {
    try {
        const { id_ficha, id_usuario, id_eps, informacion } = req.body
        const verificado = await prisma.verificado.create({
            data: {
                id_ficha: id_ficha,
                id_usuario: id_usuario,
                id_eps: id_eps,
                informacion: informacion
            }
        })
        res.status(200).json({ message: "Verificado creado correctamente", data: verificado })
    } catch (error) {
        console.error("Error al obtener la ficha:", error)
        res.status(500).json({ error: "Error interno del servidor al obtener la ficha" })
    }
})

app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`)
})

//el verificador debe recibir tareas, lo estamos simulando con 3 numeros aleatorios
app.get("/api/fichas/Verficador", async (req: Request, res: Response) => {
    try {
        const numbers = Array.from({ length: 3 }, () => Math.random());
        const id_eps = Number(req.query.id_eps)
        const fichas = await prisma.ficha.findMany({
            where: {
                id_eps: id_eps,
                id_ficha: { in: numbers }
            },
            select: {
                id_ficha: true,
                nombre_inspector: true,
                DNI_inspector: true,
                firma_inspector: true,
                id_eps: true,
                id_suministro: true,
                esCorrecto: true
            }
        })


        const condicionPredio = await prisma.condicion_del_predio.findMany({
            where: {
                id_ficha: { in: numbers }
            },
            select: {
                id_ficha: true,
                id_tPredio: true,
                predio_habitado: true,
                id_acPredio: true,
                id_eps: true
            }
        })

        const conexionAguaPredio = await prisma.conexion_agua_predio.findMany({
            where: {
                id_ficha: { in: numbers }
            },
            select: {
                id_ficha: true,
                id_Uconexion: true,
                id_geoConexion: true,
                id_Sconexion: true,
                id_estado_caja: true,
                id_Lconexion: true,
                material_pista: true,
                material_vereda: true,
                id_Dconexion: true,
                id_eps: true
            }
        })

        const conexionDesaguePredio = await prisma.inspeccion_desague.findMany({
            where: {
                id_ficha: { in: numbers }
            },
            select: {
                id_ficha: true,
                id_Cdesague: true,
                id_UCdesague: true,
                id_geoDesague: true,
                id_Udesague: true,
                id_eps: true
            }
        })


        res.json({ fichas, condicionPredio, conexionAguaPredio, conexionDesaguePredio })

    } catch (error) {
        console.error("Error al obtener las fichas para el verificador:", error)
        res.status(500).json({ error: "Error interno del servidor al obtener las fichas para el verificador" })
    }
})