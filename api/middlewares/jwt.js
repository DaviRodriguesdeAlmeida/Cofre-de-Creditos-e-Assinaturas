const jwt = require("jsonwebtoken")
require("dotenv").config()


function criarToken(usuario){
    const payload = { sub:usuario.id }
    const secret = process.env.JWT_SECRET
    const options = { expiresIn: "2h" }
    const token = jwt.sign(payload, secret, options)
    return token
}

function validarToken(token){


}

module.exports = {
    validarToken,
    criarToken
}