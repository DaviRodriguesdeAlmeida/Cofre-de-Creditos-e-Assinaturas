const pool = require("../database/db")

class itensModel {
    static async all(){
        const sql = 'SELECT id, nome, tipo, preco_centavos FROM itens WHERE ativo = true;'
        const itens = await pool.query(sql)
        return itens
    }

    static async get(id){
        const sql = 'SELECT id, nome, tipo, preco_centavos FROM itens WHERE id = $1;'
        const item = await pool.query(sql,[id])
        return item
    }

    static async put(id, data){
        const {nome, tipo, preco_centavos, creditos, ativo} = data
        const sql = `UPDATE itens SET 
            nome = COALESCE($1, nome),
            tipo = COALESCE($2, tipo),
            preco_centavos = COALESCE($5, preco_centavos), 
            creditos = COALESCE($3, tipo),
            ativo = COALESCE($3, tipo)
            WHERE id = $6 `
        const item = await pool.query(sql, [nome, tipo, preco_centavos, creditos, ativo, id])
        return item
    }//nao testado

    static async create(data){
        const sql = "INSERT INTO ITENS(nome, tipo, preco_centavos) VALUES($1, $2, $3) RETURNING id"
        const item = await pool.query(sql, Object.values(data))
        return item
    }

    static async delete(id){
        const sql = "DELETE FROM itens WHERE id = $1"
        const item = await pool.query(sql, [id])
        return item//aprendi que em pg quando deleta e nao afeta nada rowcount da 0 acho que criar deve ser igual
    }
}//estou retornando tudo pq os dados do item pode ser usado pra validacao como citado no delete mas tenho que colocar no catch depois pra erros que param o sistema ou algo assim

module.exports = itensModel