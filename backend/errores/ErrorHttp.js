class ErrorHttp extends Error
{
    constructor(mensaje, estado)
    {
        super(mensaje);
        this.name = "ErrorHttp";
        this.status = estado;
    }
}

module.exports = ErrorHttp;