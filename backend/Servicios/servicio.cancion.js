const ErrorHTTP = require ("../Errores/errores")
class ServerSong{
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
            throw new ErrorHTTP("La cancion no existe", 404);
        }
        return buscado;
    }
    async crear(cancion){
        if (!cancion || !cancion.titulo){
            throw new ErrorHTTP("La cancion necesita un titulo",400);
        }if(!cancion || !cancion.artista){
            throw new ErrorHTTP("La cancion necesita un artista",400);
        }
        const nuevo = await this.repositorio.crear(cancion);
        
        return nuevo
    }
    async actualizar(id, datos){
        if (!datos){
            throw new ErrorHTTP("Faltan los datos para modificar",400);
        }
        if (!datos || !datos.titulo){
            throw new ErrorHTTP("La cancion necesita un titulo",400);
        }
        if(!datos || !datos.artista){
            throw new ErrorHTTP("La cancion necesita un artista",400);
        }
        if (Object.hasOwn(datos, "_id")){
            throw new ErrorHTTP("La id no se puede modificar",400);
        }
        const act_cancion = await this.repositorio.actualizar(id, datos);
        if(!act_cancion){
            throw new ErrorHTTP("Cancion no encontrada",404);
        }
        return act_cancion;
    }
    async actualizarParcial(id, datos){
         if (!datos ||!Object.keys(datos).length ){
            throw new ErrorHTTP("Faltan los datos para modificar",400);
        }
        if (Object.hasOwn(datos, "titulo")){
        if (!datos || !datos.titulo){
            throw new ErrorHTTP("La cancion necesita un titulo",400);
        }}
        if (Object.hasOwn(datos, "artista")){
        if(!datos || !datos.artista){
            throw new ErrorHTTP("La cancion necesita al menos un artista",400);
        }}
        if (Object.hasOwn(datos, "_id")){
            throw new ErrorHTTP("La id no se puede modificar",400);
        }const actp_cancion =await this.repositorio.actualizarParcial(id, datos);
        if(!actp_cancion){
            throw new ErrorHTTP("Cancion no encontrada",404);
        }
        return actp_cancion;
    } 
     async eliminar(id){
        const eliminar = await this.repositorio.eliminar(id)
        if (!eliminar){
            throw new ErrorHTTP("La cancion no fue encontrada",404);
        }
        return eliminar
    }
}
module.exports = ServerSong;