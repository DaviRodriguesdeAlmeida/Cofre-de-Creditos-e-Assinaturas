class AppError extends Error {
    constructor(
        message, 
        {
            code = "APP_ERROR", 
            statusCode = 400, 
            cause = null, 
            details = null, 
            isOperational = true
        } = {}
    ){
        super(message, cause ? { cause } : undefined)
        this.name = this.constructor.name;
        this.code = code
        this.statusCode = statusCode
        this.details = details 
        this.isOperational = isOperational
        Error.captureStackTrace?.(this, this.constructor);
    }
}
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

module.exports = {
    AppError,
    DatabaseError,
    ForbiddenError,
    UnauthorizedError,
    NotFoundError,
    ConflictError,
    BadRequestError,
    ValidationError
}