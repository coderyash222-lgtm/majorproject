export class AuthError extends Error {
    status;
    code;
    constructor(status, code, message) {
        super(message);
        this.status = status;
        this.code = code;
        this.name = "AuthError";
    }
}
//# sourceMappingURL=errors.js.map