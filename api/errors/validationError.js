const AppError = require("./appError")

class ValidationError extends AppError {
    constructor(message = "Erro de validacao", option = {}){
        super(
            message,
            {
                code: "VALIDATION_ERROR",
                statusCode: 422,
                isOperational: true,
                ...option
            }
        )
    }
}

module.exports = ValidationError
