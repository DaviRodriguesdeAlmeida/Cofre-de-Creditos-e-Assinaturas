const express = require("express")
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

app.get("/health", (req, res) => {
    return res.status(200).json({ok:true, uptime: Math.round(process.uptime())})
})

app.use((req, res) => {
return res.status(404).json({error: "Rota nao encontrada"})
})

module.exports = app