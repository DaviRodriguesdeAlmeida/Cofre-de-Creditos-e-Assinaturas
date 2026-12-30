const { validarLogin, validarSenha, validarCadastro, codificarSenha } = require("../validators/usuarios")
const { ValidationError, UnauthorizedError, NotFoundError, ConflictError } = require("../errors/index")
const { criarToken } = require("../middlewares/jwt")
const usuariosModel = require("../models/usuarios")

class usuariosService {
    static async login(email, senha){
        const validacao = validarLogin({ email, senha })

        if(!validacao.success){
            throw new ValidationError(validacao.error.message, validacao.error.option)
        }

        const resultado = await usuariosModel.buscarPorEmail(email)
        const usuario = resultado.rows[0]

        if(!usuario){
            throw new NotFoundError(
                "Não existe nenhum usuario com este email",{ 
                code:"USER_NOT_FOUND"
            })
        }
        if(!(await validarSenha(usuario, senha))){
            throw new UnauthorizedError("Email ou senha invalidos",{
                code:"INVALID_PASSWORD"
            })
        }
        return {
            id:usuario.id,
            token: criarToken(usuario)
        }
    }

    static async cadastro(nome, email, senha){
        const validacao = validarCadastro({nome, email, senha})
        
        if(!validacao.success){
            throw new ValidationError(validacao.error.message,validacao.error.option)
        }
        
        const resultadoEmail = await usuariosModel.buscarPorEmail(email)
        const usuario = resultadoEmail.rows[0]

        if(usuario){
            throw new ConflictError("Ja existe um usuario com este email!",{
                code:"CONFLICT_USER_EXISTS"
            })
        }

        const senhaHash = await codificarSenha(senha)

        const resultadoCadastro = await usuariosModel.cadastrar(nome, email, senhaHash)
        return { id: resultadoCadastro.rows[0] }
    }
}

module.exports = usuariosService
