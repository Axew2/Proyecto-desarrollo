class repohistorialls extends repobase
{
    constructor(clave)
    {
        super();
        this.clave = clave;
    }

    async listar()
    {
        const datos = localStorage.getItem(this.clave);

        if(datos === null)
        {
            return [];
        }

        return JSON.parse(datos);
    }

    async crear(reproduccion)
    {
        const historial = await this.listar();
        historial.push(reproduccion);
        localStorage.setItem(this.clave, JSON.stringify(historial));
        return reproduccion;
    }
}

class repohistorialAPIII extends repobase{
    async listar(){
        try{
            const LIstAhisTORIAL = await fetch("/api/historial");

            if(!LIstAhisTORIAL.ok){
                throw new Error("No fue posible obtener los registros de historial");
            }

            const REsulTAr = await LIstAhisTORIAL.json();
            return REsulTAr;
        }
        catch(error){
            console.log("A causa del siguiente error, no se logro obtener la peticion", error);
            throw error;
        }
    }

    async crear(){
        try{

        }
        catch(error){

        }
    }
}