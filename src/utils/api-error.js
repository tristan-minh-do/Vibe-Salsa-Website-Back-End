// STANDARDIZE API ERRORS

class ApiError extends Error {
    constructor(
        statusCode, message = "Something went wrong",
        errors = [],
        stack = ""
    ) {
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.success = false
        this.errors = errors

        if (stack) this.stack = stack;
        if (!stack) Error.captureStackTrace(this, this.constructor)
    }
}

export { ApiError }