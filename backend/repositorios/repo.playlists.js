const Playlist = require("../modelos/playlist.js");


// Funciona como un repositorio normal que se encarga de definir los métodos utilizados, listar por usuario, buscar por id usuario, crear, editar, eliminar
// y comprobar si una playlist existe (bpid), esto es sin importar su propietario.
class repoplaylists
{
    async lpusuario(usuarioId)
    {
        const playlists = await Playlist.find({ usuarioId: usuarioId });
        return playlists;
    }

    async bpidusuario(id, usuarioId)
    {
        const playlist = await Playlist.findOne({ _id: id, usuarioId: usuarioId });

        return playlist;
    }
    async buscar(id){
        const buscar = await Playlist.findById(id)
        return buscar;
    }
    async crear(titulo, canciones, usuarioId)
    {
        const playlist = await Playlist.create({ titulo: titulo, canciones: canciones, usuarioId: usuarioId });
        return playlist;
    }
    async editar(id, usuarioId, cambios)
    {
        const playlist = await Playlist.findOneAndUpdate({ _id: id, usuarioId: usuarioId }, { $set: cambios }, { new: true, runValidators: true });
        return playlist;
    }
    async eliminar(id, usuarioId)
    {
        const playlist = await Playlist.findOneAndDelete( { _id: id, usuarioId: usuarioId } );
        return playlist;
    }
    async bpid(id)
    {
        const playlist = await Playlist.findById(id);
        return playlist;
    }
}
module.exports = repoplaylists;


/* En el async editar, utilicé $set, en el manual de mongodb explican su funcionamiento, que basicamente sirve para reemplazar el valor de un campo con el valor especificado. */
