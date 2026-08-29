// STANDARDIZE API RESPONSES

class ApiResponse {
    constructor(statusCode, data, message = "Success in API request") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400; // Boolean
    }
}

export { ApiResponse };