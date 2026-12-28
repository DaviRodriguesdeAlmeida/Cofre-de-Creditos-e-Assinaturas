const express = require("express")
const erroHandler = require("./middlewares/erroHandler")
const { NotFoundError } = require("./configs/errors")
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

app.get("/health", (req, res) => {
    return res.status(200).json({ok:true, uptime: Math.round(process.uptime())})
})

app.use((req, res) => {
    throw new NotFoundError( 
        `Rota nao encontrada: ${req.method} ${req.originalUrl}`, 
        {   code: "ROUTE_NOT_FOUND" }
    )
})

app.use(erroHandler)

module.exports = app