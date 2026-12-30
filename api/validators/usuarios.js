const zod = require("zod")
const bcrypt = require("bcrypt")

async function validarSenha(usuario, senha){
    return bcrypt.compare(senha, usuario.senha_hash)
}

async function codificarSenha(senha){
    const saltRounds = 10
    return bcrypt.hash(senha, saltRounds)
}

const schemaLogin = zod.object({
    email: zod.string()
        .min(1, "O campo email é obrigatório!")
        .pipe(zod.email("Formato de email invalido!")),
    senha: zod.string({ message: "A senha deve ser um texto!" })
        .min(6, "O campo senha deve ter no minimo 6 caracteres!")
        .max(10, "O campo senha deve ter no maximo 10 caracteres!")
        .regex(/^[a-zA-Z0-9]+$/, "A senha deve conter apenas letras e números!")
})

const schemaCadastro = zod.object({
    nome: zod.string()
        .min(3, "O nome deve conter no minimo 3 caracteres!")
        .max(100, "O nome deve conter no maximo 100 caracteres!"),
    email: zod.string()
        .min(1, "O campo email é obrigatório!")
        .pipe(zod.email("Formato de email invalido!")),
    senha: zod.string({ message: "A senha deve ser um texto!" })
        .min(6, "O campo senha deve ter no minimo 6 caracteres!")
        .max(10, "O campo senha deve ter no maximo 10 caracteres!")
        .regex(/^[a-zA-Z0-9]+$/, "A senha deve conter apenas letras e números!")
})

function buscarCodigo(issue) {
    if (issue.code === "invalid_type" && issue.input === undefined) {
        return 1001 // CAMPO_OBRIGATORIO
    }
    if (issue.code === "too_small" && issue.minimum === 1) {
        return 1001 // CAMPO_OBRIGATORIO (string vazia)
    }

    switch (issue.code) {
        case "invalid_type":
            return 1002 // TIPO_INVALIDO
        case "too_small":
            return 1003 // TAMANHO_MINIMO
        case "too_big":
            return 1004 // TAMANHO_MAXIMO
        case "invalid_format":
            return 1005 // FORMATO_INVALIDO
        default:
            return 1099 // ERRO_VALIDACAO_GENERICO
    }
}

function buscarDadosErro(codigoDoErro, campo) {
    const mapaErros = {
        1001: {
            message: `O campo ${campo} e obrigatorio`,
            option: {
                code: "CAMPO_OBRIGATORIO",
                statusCode: 422,
                details: { campo, codigoInterno: 1001 }
            }
        },
        1002: {
            message: `O campo ${campo} possui tipo invalido`,
            option: {
                code: "TIPO_INVALIDO",
                statusCode: 422,
                details: { campo, codigoInterno: 1002 }
            }
        },
        1003: {
            message: campo === "senha"
                ? "A senha deve ter no minimo 6 caracteres"
                : campo === "nome"
                    ? "O nome deve ter no minimo 3 caracteres"
                    : `O campo ${campo} nao atingiu o tamanho minimo`,
            option: {
                code: "TAMANHO_MINIMO",
                statusCode: 422,
                details: { campo, codigoInterno: 1003 }
            }
        },
        1004: {
            message: campo === "senha"
                ? "A senha deve ter no maximo 10 caracteres"
                : campo === "nome"
                    ? "O nome deve ter no maximo 100 caracteres"
                    : `O campo ${campo} excedeu o tamanho maximo`,
            option: {
                code: "TAMANHO_MAXIMO",
                statusCode: 422,
                details: { campo, codigoInterno: 1004 }
            }
        },
        1005: {
            message: campo === "email"
                ? "Formato de email invalido"
                : campo === "senha"
                    ? "A senha deve conter apenas letras e numeros"
                    : `O campo ${campo} possui formato invalido`,
            option: {
                code: "FORMATO_INVALIDO",
                statusCode: 422,
                details: { campo, codigoInterno: 1005 }
            }
        },
        1099: {
            message: `Erro de validacao no campo ${campo}`,
            option: {
                code: "ERRO_VALIDACAO_GENERICO",
                statusCode: 422,
                details: { campo, codigoInterno: 1099 }
            }
        }
    }

    return mapaErros[codigoDoErro] ?? mapaErros[1099]
}

function validarLogin(dados) {
    const resultado = schemaLogin.safeParse(dados)

    if (resultado.success) {
        return { success: true, data: resultado.data }
    }

    const issue = resultado.error.issues[0]
    const campo = issue?.path?.[0] ?? "desconhecido"
    const codigoDoErro = buscarCodigo(issue)
    const error = buscarDadosErro(codigoDoErro, campo)

    return { success: false, error }
}


function validarCadastro(dados){
    const resultado = schemaCadastro.safeParse(dados)

    if(resultado.success){
        return { success: true, data: resultado.data}
    }

    const issue = resultado.error.issues[0]
    const campo = issue?.path?.[0] ?? "desconhecido"
    const codigoDoErro = buscarCodigo(issue)
    const error = buscarDadosErro(codigoDoErro, campo)

    return { success: false, error }

}

module.exports = {
    schemaLogin,
    schemaCadastro,
    validarLogin,
    validarCadastro,
    validarSenha,
    codificarSenha
}