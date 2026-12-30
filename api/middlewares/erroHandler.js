const { AppError } = require("../errors")

function erroHandler(err, req, res, next) {
    if (err instanceof SyntaxError && err.type === "entity.parse.failed") {
        return res.status(400).json({
            code: "INVALID_JSON",
            message: "JSON invalido no corpo da requisicao",
        });
    }

    if(err instanceof AppError && err.isOperational){
        const body = {
            message: err.message,
            code: err.code,
        }

        if(err.details !== null){
            body.details = err.details
        }
        return res.status(err.statusCode).json(body)
    }
    
     console.error("[ERRO INTERNO]", {
        name: err.name,
        code: err.code,
        message: err.message,
        cause: err.cause,
        stack: err.stack,
    });

    return res.status(500).json({
        code: "INTERNAL_SERVER_ERROR",
        message: "Erro interno do servidor",
    });
}

module.exports = erroHandler