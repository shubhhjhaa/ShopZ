export class AppError extends Error{
    constructor(StatusCode,message){
        super(message);
        this.StatusCode = StatusCode;
    }
}