import express, {Request, Response, NextFunction} from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser"
import cors from "cors"
import { PrismaClient } from "./generated/prisma"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const prisma = new PrismaClient()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended : true }))
app.use(cors())

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})

//todo esto es la parte del iniciar sesion, y la validacion de la información
app.get("/login", async (req: Request, res: Response) => {
    try {
        const { nombreUsuario, DNI } = req.body;

        if (nombreUsuario && DNI) {
            const usuario = await prisma.usuario.findFirst({
                where: {
                    dni_usuario: DNI,
                    nombre_completo: nombreUsuario
                },
                select: {
                    id_usuario: true,
                    nombre_completo: true,
                    dni_usuario: true,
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

    } catch (error) {
        res.status(400).send({
            status: 400,
            message: "Error al iniciar sesión"
        });
        console.log(error);
    }
});

app.get("/informacionFicha", async (req: Request, res: Response) => {
    try {
        const {id_eps} = req.body
        const condicionPredio = await prisma.tipo_predio.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_tPredio : true,
                nombre_tPredio : true,

            }

        })
        const actividadPredio = await prisma.actividad_del_predio.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_acPredio : true,
                nombre_acPredio : true,

            }
            
        })
        const ubicacionConexionAgua = await prisma.ubicacion_conexion.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_Uconexion : true,
                nombre_Uconexion : true,

            }
            
        })
        const situacionConexionAgua = await prisma.situacion_conexion.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_Sconexion : true,
                nombre_Sconexion : true,
                evidencia_Sconexion : true,
            }
            
        })
        
        const lugarConexion = await prisma.lugar_conexion.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_Lconexion : true,
                nombre_Lconexion : true,
                evidencia_Lconexion : true
            }
            
        })
        const datosConexionImpedimentos = await prisma.datos_conexion_impedimentos.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_Dconexion : true,
                nombre_Dconexion : true,
                evidencia_Dconexion : true

            }
            
        })
        const ubicacionConexionDesague = await prisma.ubicacion_conexion_desague.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_UCdesague : true,
                nombre_UCdesague : true,
                evidencia_UCdesague : true

            }
            
        })
        
        const usoDesague = await prisma.uso_desague.findMany({
            where: {
                id_eps: id_eps

            },   
            select: {
                id_Udesague : true,
                nombre_Udesague : true,
                evidencia_Udesague : true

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