const AppError = require("./appError")
const ConflictError = require("./conflictError")
const BadRequestError = require("./badRequestError")
const ValidationError = require("./validationError")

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

    static discover(err){
        if (err instanceof AppError) {
            return err
        }

        if (err?.code === "23505") {
            return new ConflictError("Registro duplicado", {
                code: "DB_UNIQUE_VIOLATION",
                cause: err
            })
        }

        if (err?.code === "23503") {
            return new BadRequestError("Referencia invalida", {
                code: "DB_FOREIGN_KEY_VIOLATION",
                cause: err
            })
        }

        if (["22P02", "22001", "23502", "23514"].includes(err?.code)) {
            return new ValidationError("Dados invalidos", {
                code: "DB_VALIDATION_ERROR",
                cause: err
            })
        }

        if (["57014", "ETIMEDOUT"].includes(err?.code)) {
            return new DatabaseError("Tempo limite excedido no banco de dados", {
                code: "DB_TIMEOUT",
                statusCode: 504,
                cause: err
            })
        }

        if (["53300", "ECONNREFUSED", "ENOTFOUND", "ECONNRESET", "08001", "08006", "57P01"].includes(err?.code)) {
            return new DatabaseError("Banco de dados indisponivel", {
                code: "DB_CONNECTION_ERROR",
                statusCode: 503,
                cause: err
            })
        }

        return new DatabaseError("Erro no banco de dados", {
            cause: err
        })
    }
}

module.exports = DatabaseError