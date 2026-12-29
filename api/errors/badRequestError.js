const AppError = require("./appError")

class BadRequestError extends AppError {
    constructor(message = "Requisicao invalida", option = {}){
        super(
            message,
            {
                code: "BAD_REQUEST",
                statusCode: 400,
                isOperational: true,
                ...option
            }
        )
    }
}

module.exports = BadRequestError