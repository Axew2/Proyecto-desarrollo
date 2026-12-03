// Se sigue la misma estructura que las otras repos.

class repobibliotecals extends repobase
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
    async crear(cancion)
    {
        const canciones = await this.listar();

        for(let i = 0; i < canciones.length; i++)
        {
            if(canciones[i].id === cancion.id)
            {
                throw new Error("La canción ya está registrada.")
            }
        }

        canciones.push(cancion);
        localStorage.setItem(this.clave, JSON.stringify(canciones));
        return cancion;
    }
    async editar(cancion)
    {
        const canciones = await this.listar();

        for(let i = 0; i < canciones.length; i++)
        {
            if(canciones[i].id === cancion.id)
            {
                canciones[i] = { ...canciones[i], ...cancion };
                localStorage.setItem(this.clave, JSON.stringify(canciones));
                return canciones[i];
            }
        }
        throw new Error("Canción no encontrada/disponible.")
    }
    async eliminar(id)
    {
        const canciones = await this.listar();

        for(let i = 0; i < canciones.length; i++)
        {
            if(canciones[i].id === id)
            {
                const eliminada = canciones[i];
                canciones.splice(i, 1);
                localStorage.setItem(this.clave, JSON.stringify(canciones));
                return eliminada;
            }
        }
        throw new Error("Cancion no encontrada/disponible.")
    }
}

class repobibliotecaAPIII extends repobase{
    async listar(){
        try{
            const GuARdaToken = localStorage.getItem("Token");
            const CReaARlisBIBLIO = await fetch("/api/canciones", {headers:{"Authorization":"Bearer " + GuARdaToken}});

            if(CReaARlisBIBLIO.status === 401){
                localStorage.removeItem("Token");
            }   

            if(!CReaARlisBIBLIO.ok){
                const ErROrMEnsa = await CReaARlisBIBLIO.json();
                throw new Error(ErROrMEnsa.error);        
            }

            const REsulTAr = await CReaARlisBIBLIO.json();

            for(let i = 0; i < REsulTAr.length; i++){ //recorre la lista de canciones que recibe front desde back, y adapta identificadores
                REsulTAr[i].id = REsulTAr[i]._id;
                delete REsulTAr[i]._id;
            }

            return REsulTAr;
        }
        catch(error){
            console.error("No se pudp obtener la lista en biblioteca debido a error:", error);
            throw error;
        }
    }

    async crear(cancion){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const CreAcanciBILIO = await fetch("/api/canciones", {method: "POST", headers: {"Content-Type": "application/json", "Authorization":"Bearer " + GuArdaToKen}, body: JSON.stringify(cancion)});

            if(CreAcanciBILIO.status === 401){
                localStorage.removeItem("Token");
            }

            if(!CreAcanciBILIO.ok){
                const ErROrMEnsa = await CreAcanciBILIO.json();
                throw new Error(ErROrMEnsa.error);        
            }

            const REsulTAr = await CreAcanciBILIO.json();

            REsulTAr.id = REsulTAr._id;
            delete REsulTAr._id;

            return REsulTAr;
        }
        catch(error){
            console.error("Ocurrio un evento inesperado a causa de un error");
            throw error;
        }
    }

    async editar(cancion){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const EdiTORcanciBIBLIO = await fetch("/api/canciones/" + cancion.id, {method: "PUT", headers: {"Content-Type": "application/json", "Authorization":"Bearer " + GuArdaToKen}, body: JSON.stringify(cancion)}); 
            
            if(EdiTORcanciBIBLIO.status === 401){
                localStorage.removeItem("Token");
            }

            if(!EdiTORcanciBIBLIO.ok){
                const ErROrMEnsa = await EdiTORcanciBIBLIO.json();
                throw new Error(ErROrMEnsa.error);        
            }

            const REsulTAr = await EdiTORcanciBIBLIO.json();

            REsulTAr.id = REsulTAr._id;
            delete REsulTAr._id;  

            return REsulTAr;
        }
        catch(error){
            console.log("Aparecio un error que impidio la consulta o accion solicitada", error);
            throw error;
        }
    }

    async eliminar(id){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const ELIminAcanciBIBLIO = await fetch("/api/canciones/" + id, {method: "DELETE", headers:{"Authorization":"Bearer " + GuArdaToKen}});
            
            if(ELIminAcanciBIBLIO.status === 401){
                localStorage.removeItem("Token");
            }

            if(!ELIminAcanciBIBLIO.ok){
                const ErROrMEnsa = await ELIminAcanciBIBLIO.json();
                throw new Error(ErROrMEnsa.error);        
            }
        }
        catch(error){
            console.log("Error al momento de intentar eliminar la cancion");
            throw error;
        }
    }

}