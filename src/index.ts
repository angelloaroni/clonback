import express, { Request, Response, NextFunction } from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser"
import cors from "cors"
import { PrismaClient } from "./generated/prisma"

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

        if (nombreUsuario && DNI) {
            const usuario = await prisma.usuario.findFirst({
                where: {
                    dni_usuario: DNI,
                    nombre_completo: nombreUsuario
                },
                select: {
                    id_usuario: true,
                    codigo_usuario: true,
                    dni_usuario: true,
                    nombre_completo: true,
                    id_eps: true,
                    cargo_usuario: true,
                    firma: true
                }
            });

            res.send({
                status: 200,
                message: "Información correcta",
                data: usuario
            });
        } else {
            res.status(400).send({
                status: 400,
                message: "Faltan datos"
            });
        }
        res.status(400).send({
            status: 400,
            message: "Error al obtener la información del usuario"
        })
    } catch (error) {
        res.status(400).send({
            status: 400,
            message: "Error al iniciar sesión"
        });
        console.log(error);
    }
});

app.get("/api/informacionFicha", async (req: Request, res: Response) => {
    try {
        const id_eps = Number(req.query.id_eps)
        const condicionPredio = await prisma.tipo_predio.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_tPredio: true,
                nombre_tPredio: true,
            }

        })
        const actividadPredio = await prisma.actividad_del_predio.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_acPredio: true,
                nombre_acPredio: true,
            }

        })
        const ubicacionConexionAgua = await prisma.ubicacion_conexion.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_Uconexion: true,
                nombre_Uconexion: true,

            }

        })
        const situacionConexionAgua = await prisma.situacion_conexion.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_Sconexion: true,
                nombre_Sconexion: true,
                evidencia_Sconexion: true,
            }

        })

        const lugarConexion = await prisma.lugar_conexion.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_Lconexion: true,
                nombre_Lconexion: true,
                evidencia_Lconexion: true
            }

        })
        const datosConexionImpedimentos = await prisma.datos_conexion_impedimentos.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_Dconexion: true,
                nombre_Dconexion: true,
                evidencia_Dconexion: true

            }

        })
        const ubicacionConexionDesague = await prisma.ubicacion_conexion_desague.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_UCdesague: true,
                nombre_UCdesague: true,
                evidencia_UCdesague: true

            }

        })

        const usoDesague = await prisma.uso_desague.findMany({
            where: {
                id_eps: id_eps

            },
            select: {
                id_Udesague: true,
                nombre_Udesague: true,
                evidencia_Udesague: true
            }

        })
        res.send({
            status: 200,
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
    }

    catch (error) {
        console.log("Error al obtener la información de la ficha");
        console.log(error);
    }


});

app.post("/api/fichas", async (req: Request, res: Response) => {
    try {
        const {
            nombre_inspector,
            id_inspector,
            DNI_inspector,
            firma_inspector,
            id_eps,
            esCorrecto,
            latitud_predio,
            longitud_predio,
            id_tPredio,
            predio_habitado,
            id_acPredio,
            evidencia_predio,
            id_geoPredio,
            medidores,
            conexionAgua,
            id_medidor_predio,
            id_conexionAgua_predio,
            id_condicion_predio,
            latitud_desague,
            longitud_desague,
            id_Cdesague,
            id_UCdesague,
            id_Udesague,
            id_usuario,
            informacion
        } = req.body

        const nuevaFicha = await prisma.$transaction(async () => {
            // 1. Crear Ficha
            const ficha = await prisma.ficha.create({
                data: {
                    nombre_inspector,
                    id_inspector,
                    DNI_inspector,
                    firma_inspector,
                    id_eps,
                    esCorrecto: true
                }
            })

            // 2. Crear georeferencia_predio
            let id_geoPredio = null;

            const geoPredio = await prisma.georeferencia_predio.create({
                data: {
                    latitud_predio,
                    longitud_predio,
                    id_eps
                }
            })
            id_geoPredio = geoPredio.id_geoPredio;


            // 3. Relacionar condicion_del_predio
            const condicionPredio = await prisma.condicion_del_predio.create({
                data: {
                    id_ficha: ficha.id_ficha,
                    id_geoPredio: id_geoPredio,
                    id_tPredio,
                    predio_habitado,
                    id_acPredio,
                    evidencia_predio,
                    id_eps
                }
            })

            // Guardar medidores si vienen en el array
            if (medidores && Array.isArray(medidores)) {
                for (const medidor of medidores) {
                    await prisma.medidor_predio.create({
                        data: {
                            id_ficha: ficha.id_ficha,
                            numero_medidor: medidor.numero_medidor,
                            lectura_medidor: medidor.lectura_medidor,
                            evidencia_medidor: medidor.evidencia_medidor,
                            id_eps
                        }
                    })
                }
            }

            // 4. Guardar conexiones de agua si vienen en el array
            if (conexionAgua && Array.isArray(conexionAgua)) {
                for (const conexion of conexionAgua) {
                    let id_geoConexion = null;

                    // Si vienen coordenadas para esta conexión, crear la georeferencia_conexion
                    if (conexion.latitud_conexion !== undefined && conexion.longitud_conexion !== undefined) {
                        const geoConexion = await prisma.georeferencia_conexion.create({
                            data: {
                                latitud_conexion: conexion.latitud_conexion,
                                longitud_conexion: conexion.longitud_conexion,
                                id_eps
                            }
                        })
                        id_geoConexion = geoConexion.id_geoConexion;
                    }

                    await prisma.conexion_agua_predio.create({
                        data: {
                            id_ficha: ficha.id_ficha,
                            id_Uconexion: conexion.id_Uconexion,
                            id_geoConexion: id_geoConexion,
                            evidencia_conexion: conexion.evidencia_conexion,
                            id_Sconexion: conexion.id_Sconexion,
                            id_estado_caja: conexion.id_estado_caja,
                            id_Lconexion: conexion.id_Lconexion,
                            material_pista: conexion.material_pista,
                            evidencia_material_pista: conexion.evidencia_material_pista,
                            material_vereda: conexion.material_vereda,
                            evidencia_material_vereda: conexion.evidencia_material_vereda,
                            id_Dconexion: conexion.id_Dconexion,
                            id_eps
                        }
                    })
                }
            }

            // 5. Crear georreferencia_desague y registrar inspeccion_desague
            let id_geoDesague = null;
            if (latitud_desague !== undefined && longitud_desague !== undefined) {
                const geoDesague = await prisma.georreferencia_desague.create({
                    data: {
                        latitud_desague,
                        longitud_desague,
                        id_eps
                    }
                })
                id_geoDesague = geoDesague.id_geoDesague;
            }

            // Crear la inspeccion_desague si hay al menos uno de los valores relacionados (o las coordenadas mismas)
            if (id_Cdesague || id_UCdesague || id_Udesague || id_geoDesague) {
                await prisma.inspeccion_desague.create({
                    data: {
                        id_ficha: ficha.id_ficha,
                        id_Cdesague,
                        id_UCdesague,
                        id_geoDesague: id_geoDesague,
                        id_Udesague,
                        id_eps
                    }
                })
            }

            // 6. Registrar en la tabla verificado
            if (id_usuario !== undefined) {
                await prisma.verificado.create({
                    data: {
                        id_ficha: ficha.id_ficha,
                        id_usuario,
                        id_eps,
                        informacion
                    }
                })
            }

            return ficha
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

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`)
})
