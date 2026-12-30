const express = require("express")
const erroHandler = require("./middlewares/erroHandler")
const { NotFoundError } = require("./errors")
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

const usuariosRoutes = require("./routers/usuarios")

app.use("/usuarios",usuariosRoutes)

app.get("/health", (req, res) => {
    return res.status(200).json({ok:true, uptime: Math.round(process.uptime())})
})

app.use((req, res) => {
    const message = `Rota nao encontrada: ${req.method} ${req.originalUrl}`
    throw new NotFoundError( message, {code: "ROUTE_NOT_FOUND"})
})

app.use(erroHandler)

module.exports = app