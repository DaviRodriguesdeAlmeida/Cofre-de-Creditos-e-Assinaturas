const pool = require("../database/db")
const { NotFoundError, DatabaseError } = require("../errors")

class usuariosModel {
    static async buscarPorEmail(email){
        try{
            const sql = "SELECT * FROM usuarios where email = $1"
            const usuario = await pool.query(sql,[email])
            return usuario

        }catch(err){
            throw DatabaseError.discover(err)
        }
    }

    static async cadastrar(nome, email, senhaHash){
        try{
            const sql = "INSERT INTO usuarios (nome, email, senha_hash) values ($1, $2, $3) RETURNING id"
            const usuario = await pool.query(sql,[nome, email, senhaHash])
            return usuario

        }catch(err){
            throw DatabaseError.discover(err)
        }
    }
}


module.exports = usuariosModel