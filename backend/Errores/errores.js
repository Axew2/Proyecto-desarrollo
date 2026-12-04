class ErrorHTTP extends Error{ 
    constructor(message, status){
        super(message) ;
        this.status = status;
        this.name = "ErrorHTTP"
    }
}
module.exports = ErrorHTTP