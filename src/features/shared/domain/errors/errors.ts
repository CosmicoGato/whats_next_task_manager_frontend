export class DomainError extends Error {
    readonly status?: number;

    constructor(message: string, status?: number) {
        super(message);
        this.name = new.target.name;
        this.status = status;
    }
}

export class BadRequestError extends DomainError {}
export class UnauthorizedError extends DomainError {}
export class ForbiddenError extends DomainError {}
export class NotFoundError extends DomainError {}
export class ServerError extends DomainError {}
export class NetworkError extends DomainError {}
export class InvalidResponseError extends DomainError {}
