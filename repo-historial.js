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
            const GuArdaToKen = localStorage.getItem("Token");
            const LIstAhisTORIAL = await fetch("/api/historial", {headers:{"Authorization":"Bearer " + GuArdaToKen}});

            if(LIstAhisTORIAL.status === 401){
                localStorage.removeItem("Token");
            }

            if(!LIstAhisTORIAL.ok){
                const ErROrMEnsa = await LIstAhisTORIAL.json();
                throw new Error(ErROrMEnsa.error);
            }

            const REsulTAr = await LIstAhisTORIAL.json();
            return REsulTAr;
        }
        catch(error){
            console.log("A causa del siguiente error, no se logro obtener la peticion", error);
            throw error;
        }
    }

    async crear(reproduccion){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const CReaAhisTORIAL = await fetch("/api/historial", {method: "POST", headers: {"Content-Type": "application/json", "Authorization":"Bearer " + GuArdaToKen}, body: JSON.stringify(reproduccion)});

            if(CReaAhisTORIAL.status === 401){
                localStorage.removeItem("Token");
            }

            if(!CReaAhisTORIAL.ok){
                const ErROrMEnsa = await CReaAhisTORIAL.json();
                throw new Error(ErROrMEnsa.error);
            }
            
            const REsulTAr = await CReaAhisTORIAL.json();
            return REsulTAr;
        }
        catch(error){
            console.log("Ocurrio un error al intentar registrar la reproduccion");
            throw error;
        }
    }
}