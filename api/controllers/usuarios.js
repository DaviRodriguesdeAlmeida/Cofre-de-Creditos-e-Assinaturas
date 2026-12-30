const usuariosService = require("../services/usuarios")

class usuariosController {
    static async login(req, res){
        const { email, senha } = req.body || {}
        const login = await usuariosService.login(email, senha)
        return res.status(200).json(login)
    }

    static async cadastro(req, res){
        const { nome, email, senha } = req.body || {}
        const cadastro = await usuariosService.cadastro(nome, email, senha)
        return res.status(200).json({cadastro:cadastro})
    }
}

module.exports = usuariosController