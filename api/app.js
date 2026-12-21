const express = require("express")
const app = express()

app.use(cors())
app.use(express.json())

app.get("/health", (req, res) => {
    return res.status(200).json({"ok":true, "uptime": Math.round(process.uptime())})
})

module.exports = app