const mongoose = require("mongoose");

const playlistSchema = new mongoose.Schema({
    titulo: { type: String, required: true, trim: true },

    canciones: { type:[String], 
        // Esto permite que si yo quiero crear una playlist, al momento de completarse pueda estár vacía.
        default: [] },

   usuarioId: { 
    // Siginifica que esto lo q va a guardar es un identificador de mongodb.
    type: mongoose.Schema.Types.ObjectId,
    // El identificador solo es de un usuario que siga el modelo usuario.
    ref: "Usuario", required: true } 
});

// Función creada para poder solucionar el problema de eliminar los mensajes que aparecen con los identificadores: "_id" y "_v",
// Además de poder asignar un identificador de texto para la respuesta.
playlistSchema.set("toJSON", { transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});


const Playlist = mongoose.model("Playlist", playlistSchema);

module.exports = Playlist;