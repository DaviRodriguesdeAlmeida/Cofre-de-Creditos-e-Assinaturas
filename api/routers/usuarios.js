const express = require("express")
const router = express.Router()
const usuariosController = require("../controllers/usuarios")

router.post("/login",usuariosController.login)
router.post("/cadastro",usuariosController.cadastro)

module.exports = router