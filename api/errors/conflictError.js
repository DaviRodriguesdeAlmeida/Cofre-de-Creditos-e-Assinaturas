const AppError = require("./appError")

class ConflictError extends AppError {
    constructor(message = "Conflito de dados", option = {}){
        super(
            message,
            {
                code: "CONFLICT",
                statusCode: 409,
                isOperational: true,
                ...option
            }
        )
    }
}

module.exports = ConflictError