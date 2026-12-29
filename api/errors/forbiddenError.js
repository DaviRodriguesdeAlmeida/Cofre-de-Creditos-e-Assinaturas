const AppError = require("./appError")

class ForbiddenError extends AppError {
    constructor(message = "Acesso negado", option = {}){
        super(
            message,
            {
                code: "FORBIDDEN",
                statusCode: 403,
                isOperational: true,
                ...option
            }
        )
    }
}

module.exports = ForbiddenError