const AppError = require("./appError")

class NotFoundError extends AppError {
    constructor(message = "Recurso nao encontrado", option = {}){
        super(
            message,
            {
                code: "NOT_FOUND",
                statusCode: 404,
                isOperational: true,
                ...option
            }
        )
    }
}

module.exports = NotFoundError