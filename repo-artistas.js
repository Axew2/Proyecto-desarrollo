class repoartistasls extends repobase 
{
    constructor(clave, diniciales = [] ) 
    {
        super();
        this.clave = clave;
        this.diniciales = diniciales;
    }

    /* Recupera datos que hayan sido guardados en el navegador, o los crea. */
    async listar()
    {
        const datosguardados = localStorage.getItem(this.clave);

        if(datosguardados === null)
        {
            localStorage.setItem(this.clave, JSON.stringify(this.diniciales));
            return this.diniciales;
        }
        return JSON.parse(datosguardados);
    }

    /* Agrega un artista. */
    async crear(artista)
    {
        const artistas = await this.listar();
        artistas.push(artista);
        localStorage.setItem(this.clave, JSON.stringify(artistas));
        return artista;
    }

    /* Actualiza los datos de un artista q ya exista. */
    async editar(actualizarart)
    {
        const artistas = await this.listar();
        let encontrado = false;

        for(let i = 0; i < artistas.length; i++)
        {
            if(artistas[i].id === actualizarart.id)
            {
                artistas[i] = actualizarart;
                encontrado = true;
                break;
            }
        }

        if(!encontrado)
        {
            throw new Error("Artista no encontrado/disponible")
        }

        localStorage.setItem(this.clave, JSON.stringify(artistas));
        return actualizarart;
    }

    /* elimina un artista por su id. */
    async eliminar(id)
    {
        const artistas = await this.listar();
        const actualizarart = [];
        let encontrado = false;

        for(let i = 0; i < artistas.length; i++)
        {
            if(artistas[i].id !== id)
            {
                actualizarart.push(artistas[i]);
            }
            else
            {
                encontrado = true;
            }
        }

        if(!encontrado)
        {
            throw new Error("Artista no encontrado/disponible")
        }

        localStorage.setItem(this.clave, JSON.stringify(actualizarart));
    }

}

class repoartistasAPIIltsg extends repobase
{
    async listar(){ // cree esto para que se pueda ver la lista de artistas del JSON y traerlos como un arreglo de ibjetos pal JS <-- basti    
        try{          
            const GuArdaToKen = localStorage.getItem("Token");
            const LisTARtis = await fetch("/api/artistas", {headers: {"Authorization": "Bearer " + GuArdaToKen}});
            
            if(LisTARtis.status === 401){ // se obtuvo error 401 en la respuesta de HTTP
                localStorage.removeItem("Token");
            }

            if(!LisTARtis.ok){ //la peticion fallo 
                const ErROrMEnsa = await LisTARtis.json(); //ahora envia un mensaje tipo token expirado en lugar del generico que cree antes, es recibido del backend<--basti 
                throw new Error(ErROrMEnsa.error);
            }
            
            const REsulTAr = await LisTARtis.json();
            return REsulTAr;
        }
        catch(error){
            console.error("Error en la consulta de artistas:", error);
            throw error;
        }
    }

    async crear(artista){ // creacion del artista en el JSON <-- basti
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const CREaaRart = await fetch("/api/artistas", {method: "POST", headers: {"Content-type": "application/json", "Authorization": "Bearer " + GuArdaToKen}, body: JSON.stringify(artista) });
            
            if(CREaaRart.status === 401){
                localStorage.removeItem("Token");
            }

            if(!CREaaRart.ok){ //la peticion fallo
                const ErROrMEnsa = await CREaaRart.json();
                throw new Error(ErROrMEnsa.error);
            }

            const REsulTAr = await CREaaRart.json();
            return REsulTAr;
        }
        catch(error){
            console.error("Error en la creacion del artista:", error);
            throw error;
        }
    }

    async editar(artista){ // edicion del artista en el JSON <-- basti-
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const EDDitaRarTIS = await fetch("/api/artistas/" + artista.id, {method: "PUT", headers: {"Content-type": "application/json", "Authorization": "Bearer " + GuArdaToKen}, body: JSON.stringify(artista) }); 
            
            if(EDDitaRarTIS.status === 401){
                localStorage.removeItem("Token");
            }

            if(!EDDitaRarTIS.ok){
                const ErROrMEnsa = await EDDitaRarTIS.json();
                throw new Error(ErROrMEnsa.error);        
            }

            const REsulTAr = await EDDitaRarTIS.json();
            return REsulTAr;
        }
        catch(error){
            console.error("Ocurrio un error al momento de editar el artista");
            throw error;
        }
    }

    async eliminar(id){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const ELLIminaRRarTIS = await fetch("/api/artistas/" + id, {method: "DELETE", headers: {"Authorization": "Bearer " + GuArdaToKen}}); // el header no era necesario, porque solo quiero elimnar la id mediante la URL <-- basti
            
            if(ELLIminaRRarTIS.status === 401){
                localStorage.removeItem("Token");
            }
            
            if(!ELLIminaRRarTIS.ok){ //ahora si era necesario el header para que trabaje con el token <-- basti
                const ErROrMEnsa = await ELLIminaRRarTIS.json();
                throw new Error(ErROrMEnsa.error);        
            }    
        }
        catch(error){
            console.log("EL artista no se pudo eliminar a causa de un error en la peticion");
            throw error;
        }
    }
}