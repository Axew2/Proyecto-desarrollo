const ErrorHTTP =require ("../Errores/errores");
class ServerArt{
    constructor(repositorio){
        this.repositorio =repositorio;
    }
    async listar(){
         const lista =await this.repositorio.listar();
         return lista;
    }
    async buscar(id){
        const buscado = await this.repositorio.buscar(id)
        if (!buscado){
            throw new ErrorHTTP("Artista no encontrado", 404);
        }
        return buscado;
    }
    async crear(artista){
        if (!artista || !artista.nombre){
            throw new ErrorHTTP("El artista necesita un nombre", 400);

        }if(!artista || !Array.isArray(artista.generos)|| artista.generos.length === 0){
            throw new ErrorHTTP("el artista necesita al menos un genero", 400);

        }if(!artista || !artista.id){
            artista.id = Date.now().toString()
        }
        
        const nuevo = await this.repositorio.crear(artista);
        
        return nuevo
        
    }
    async actualizar(id, datos){
        if (!datos){
            throw new ErrorHTTP("Faltan los datos para modificar", 400);
        }
        if (!datos || !datos.nombre){
            throw new ErrorHTTP("EL artista necesita un nombre", 400);
        }
        if(!datos || !Array.isArray(datos.generos)|| datos.generos.length === 0){
            throw new ErrorHTTP("El artista necesita al menos un genero", 400);
        }
        if (datos.id && datos.id !== id){
            throw new ErrorHTTP("La id no se puede modificar", 400);
        }
        const act_artista = await this.repositorio.actualizar(id, datos);
        if(!act_artista){
            throw new ErrorHTTP("Artista no encontrado", 404);
        }
        return act_artista;
    }
    async actualizarParcial(id, datos){
         if (!datos ||!Object.keys(datos).length ){
            throw new ErrorHTTP("Faltan los datos para modificar", 400);
        }
        if (Object.hasOwn(datos, "nombre")){
        if (!datos || !datos.nombre){
            throw new ErrorHTTP("El artitsta necesita un nombre", 400);
        }}
        if (Object.hasOwn(datos, "generos")){
        if(!datos || !Array.isArray(datos.generos)|| datos.generos.length === 0){
            throw new ErrorHTTP("El artista necesita al  menos un genero", 400);
        }}
        if (Object.hasOwn(datos, "id")){
            throw new ErrorHTTP("la Id no se puede modificar", 400);
        }const actp_artista =await this.repositorio.actualizarParcial(id, datos);
        if(!actp_artista){
            throw new ErrorHTTP("Artista no encontrad", 404);
        }
        return actp_artista;
    } 
    async eliminar(id){
        const eliminar = await this.repositorio.eliminar(id)
        if (!eliminar){
            throw new ErrorHTTP("La id no existe", 404);
        }
        return eliminar
    }
}
module.exports = ServerArt;