const AppError = require("./appError")

class UnauthorizedError extends AppError {
    constructor(message = "Nao autenticado", option = {}){
        super(
            message,
            {
                code: "UNAUTHORIZED",
                statusCode: 401,
                isOperational: true,
                ...option
            }
        )
    }
}

module.exports = UnauthorizedError