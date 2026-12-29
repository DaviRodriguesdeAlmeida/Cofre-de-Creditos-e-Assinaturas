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

module.exports = AppError