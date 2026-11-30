// Servicio común también, se encarga de realizar las acciones básicas encargándose de que cada una sea válida y enviando los respectivos códigos de errores.

class splaylists
{
    constructor(repouserplay)
    {
        this.repouserplay = repouserplay;
    }

    async listar(usuarioId)
    {
        const playlists = await this.repouserplay.lpusuario(usuarioId);
        return playlists;
    }

    async verifiacceso(id, usuarioId)
    {
        //Función que se asegura de comprobar la validez de una playlist, que exista o si pertenece a si mismo o a otro usuario.
        if (typeof id !== "string" || !/^[0-9a-fA-F]{24}$/.test(id))
        {
            const error = new Error("El ID de la playlist no es válido.");
            error.status = 400;
            throw error;
        }

        const playlist = await this.repouserplay.bpid(id);

        if (!playlist)
        {
            const error = new Error("Playlist no encontrada.");
            error.status = 404;
            throw error;
        }

        // Se utiliza esto ya que Mongo usa ObjectID y en el JWT el ID es una cadena de texto.
        if (playlist.usuarioId.toString() !== usuarioId.toString())
        {
            const error = new Error("No tienes permiso para acceder a esta playlist.");
            error.status = 403;
            throw error;
        }

        return playlist;
    }
    
    // Método buscar actualizado, ahora usa verificar acceso para realizar la busqueda.
    async buscar(id, usuarioId)
    {
        const playlist = await this.verifiacceso(id, usuarioId);
        return playlist;
    }

    async crear(titulo, canciones, usuarioId)
    {
        if (typeof titulo !== "string" || !titulo.trim())
        {
            const error = new Error("El título es obligatorio.");
            error.status = 400;
            throw error;
        }

        const listcanciones = canciones === undefined ? [] : canciones;

        if (!Array.isArray(listcanciones) || listcanciones.some(cancion => typeof cancion !== "string"))
        {
            const error = new Error("Las canciones deben ser una lista de identificadores.");
            error.status = 400;
            throw error;
        }

        const playlist = await this.repouserplay.crear( titulo.trim(), listcanciones, usuarioId );
        return playlist;
    }

    async reemplazar(id, usuarioId, datos)
    {
        if (!datos || typeof datos !== "object" || Array.isArray(datos) ||
            !Object.hasOwn(datos, "titulo") ||
            !Object.hasOwn(datos, "canciones"))
        {
            const error = new Error("PUT requiere título y canciones.");
            error.status = 400;
            throw error;
        }

        return this.editar(id, usuarioId, datos);
    }

    async editar(id, usuarioId, cambios)
    {
        if (!cambios || typeof cambios !== "object" || Array.isArray(cambios))
        {
            const error = new Error("Los datos de edición no son válidos.");
            error.status = 400;
            throw error;
        }

        if (Object.keys(cambios).length === 0 || Object.keys(cambios).some(campo => campo !== "titulo" && campo !== "canciones"))
        {
            const error = new Error("No hay cambios válidos para realizar.");
            error.status = 400;
            throw error;
        }

        if (cambios.titulo !== undefined && (typeof cambios.titulo !== "string" || !cambios.titulo.trim()))
        {
            const error = new Error("El título no es válido.");
            error.status = 400;
            throw error;
        }

        if (cambios.canciones !== undefined && (!Array.isArray(cambios.canciones) || cambios.canciones.some(cancion => typeof cancion !== "string")))
        {
            const error = new Error("Las canciones deben ser una lista de identificadores.");
            error.status = 400;
            throw error;
        }

        const actualizaciones = {};
        if (cambios.titulo !== undefined)
        {
            actualizaciones.titulo = cambios.titulo.trim();
        }

        if (cambios.canciones !== undefined)
        {
            actualizaciones.canciones = cambios.canciones;
        }

        // Edité la función y le agregué este paso extra, que se encarga de verificar que exista y pertenezca al mismo usuario antes de hacer nada.
        await this.verifiacceso(id, usuarioId);
        const playlist = await this.repouserplay.editar( id, usuarioId, actualizaciones );

        if (!playlist)
        {
            const error = new Error("Playlist no encontrada.");
            error.status = 404;
            throw error;
        }

        return playlist;
    }

    async eliminar(id, usuarioId)
    {
        // Lo mismo que en la función anterior, nos encargamos de que el usuario tenga los permisos para poder eliminar la playlist (que le pertenezca a él) antes de hacer nada.
        await this.verifiacceso(id, usuarioId);
        const playlist = await this.repouserplay.eliminar(id, usuarioId);

        if (!playlist)
        {
            const error = new Error("Playlist no encontrada.");
            error.status = 404;
            throw error;
        }

        return playlist;
    }
}

module.exports = splaylists;

// Se realizaron una serie de cambios, anteriormente siempre dictaba error 404 cuando no se encontraba una playlist o pertenecía a otro usuario,
// Ahora, con verifiacceso se realizan varios pasos, como que el id esté válido (400), que exista (404), y que pertenezca al mismo usuario (403),
// evitando que otro random consulte edite o elimine playlists que no son de el.