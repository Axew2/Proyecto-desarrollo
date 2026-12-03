// Para poder crear id únicas para cada playlist y evitar el problema de tener 2 con el mismo id, se usa la sig. función:

function generaridplay()
{
    // Date.now obtiene la fecha y hora actual, tostring(36) acorta ese número, math.random saca un número random xd,
    //  .slice(2) quita el 0. del número random.
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

class repoplaylistsls extends repobase
{
    constructor(clave, diniciales = [] )
    {
        super();
        this.clave = clave;
        this.diniciales = diniciales;
    }

    async guardarPlaylists(playlists) 
    {
        localStorage.setItem(this.clave, JSON.stringify(playlists))
    }

    async obtenerPlaylists() 
    {
        const item = localStorage.getItem(this.clave)

        if(item == null)
        {
            return []
        }
        return JSON.parse(item)
    }

    async listar()
    {
        const datosguardados = localStorage.getItem(this.clave);
        let playlist;

        if (datosguardados === null)
        {
            playlist = this.diniciales.map(p => ({ ...p }));
        }
        else
        {
            playlist = JSON.parse(datosguardados);
        }

        let actualizar = datosguardados === null;

        for (let i = 0; i < playlist.length; i++)
        {
            if (!playlist[i].id)
            {
                playlist[i] = { ...playlist[i], id: generaridplay() };
                actualizar = true;
            }
        }

        if (actualizar)
        {
            localStorage.setItem(this.clave, JSON.stringify(playlist));
        }

        return playlist;
    }

    async crear(cplaylists)
    {
        const playlist = await this.listar();
        const nplaylist = { ...cplaylists, id: cplaylists.id || generaridplay() };
        
        if(playlist.some(p => p.id === nplaylist.id))
        {
            throw new Error("ID ya ocupado.")
        }

        playlist.push(nplaylist);

        localStorage.setItem(this.clave, JSON.stringify(playlist));
        return nplaylist;
    }

    async editar(actualizarplay)
    {
        const playlist = await this.listar();
        
        const index = playlist.findIndex(playlists => playlists.id === actualizarplay.id);

        if(index === -1)
        {
            throw new Error("Playlist no encontrada/disponible")
        }

        const playactualizada = { ...playlist[index], ...actualizarplay, id: playlist[index].id }

        playlist[index] = playactualizada;

        localStorage.setItem(this.clave, JSON.stringify(playlist));
        return playactualizada;
    }

    async eliminar(id) 
    {
        const playlist = await this.listar();

        const eplaylist = playlist.find( playlists => playlists.id === id );

        if (!eplaylist) 
        {
            throw new Error("Playlist no encontrada.");
        }

        const playact = playlist.filter( playlists => playlists.id !== id );

        localStorage.setItem(this.clave, JSON.stringify(playact) );

        return eplaylist;
    }
}

class repoplaylistsAPIII extends repobase{
    async listar(){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const liSTARplayLISt = await fetch("/api/playlists", {headers:{"Authorization":"Bearer " + GuArdaToKen}});

            if(liSTARplayLISt.status === 401){
                localStorage.removeItem("Token");
            }

            if(!liSTARplayLISt.ok){
                const ErROrMEnsa = await liSTARplayLISt.json();
                throw new Error(ErROrMEnsa.error);        
            }

            const REsulTAr = await liSTARplayLISt.json();
            return REsulTAr;
        }
        catch(error){
            console.log("No se logro recibir la playlist");
            throw error;
        }
    }

    async crear(cplaylists){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const CReARplayLISt = await fetch("/api/playlists", {method: "POST", headers: {"Content-Type": "application/json", "Authorization":"Bearer " + GuArdaToKen}, body: JSON.stringify(cplaylists)});

            if(CReARplayLISt.status === 401){
                localStorage.removeItem("Token");
            }

            if(!CReARplayLISt.ok){
                const ErROrMEnsa = await CReARplayLISt.json();
                throw new Error(ErROrMEnsa.error);
            }

            const REsulTAr = await CReARplayLISt.json();
            return REsulTAr;
        }
        catch(error){
            console.log("Ocurrio un error, no se puede continuar con la peticion");
            throw error;
        }
    }

    async editar(actualizarplay){
        try{
            const GuArdaToKen = localStorage.getItem("Token");

            const PLayLIStDAtoS = {titulo: actualizarplay.titulo, canciones: actualizarplay.canciones};

            const EDItoplayLISt = await fetch("/api/playlists/" + actualizarplay.id, {method:"PUT", headers: {"Content-Type": "application/json", "Authorization":"Bearer " + GuArdaToKen}, body: JSON.stringify(PLayLIStDAtoS)});
            
            if(EDItoplayLISt.status === 401){
                localStorage.removeItem("Token");
            }

            if(!EDItoplayLISt.ok){
                const ErROrMEnsa = await EDItoplayLISt.json();
                throw new Error(ErROrMEnsa.error);
            }

            const REsulTAr = await EDItoplayLISt.json(); 
            return REsulTAr;
        }
        catch(error){
            console.log("Por el resultado de un error, no es factible utilizar el metodo");
            throw error;
        }
    }

    async eliminar(id){
        try{
            const GuArdaToKen = localStorage.getItem("Token");
            const ELiminA = await fetch("/api/playlists/" + id, {method: "DELETE", headers:{"Authorization":"Bearer " + GuArdaToKen}});
            
            if(ELiminA.status === 401){
                localStorage.removeItem("Token");
            }

            if(!ELiminA.ok){
                const ErROrMEnsa = await ELiminA.json();
                throw new Error(ErROrMEnsa.error);
            }
        }
        catch(error){
            console.log("Ocurrio un problema y no es probable realizar la peticion");
            throw error;
        }
    }
}