const AppError = require("./appError")

class DatabaseError extends AppError {
    constructor(message = "Erro no banco de dados", option = {}){
        super(
            message,
            {
                code: "DATABASE_ERROR",
                statusCode: 500,
                isOperational: false,
                ...option
            }
        )
    }
}

module.exports = DatabaseError