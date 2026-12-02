const mongoose = require("mongoose");

const historialSchema = new mongoose.Schema({
    cancionId: { type: String, required: true },
    
    titulo: { type: String, required: true, trim: true },

    artista: { type:String, required: true, trim: true },

    album: { type:String, trim: true },

    fecha: {  type:Date, default: Date.now },

    // Reutilizo lo que usé en playlist.
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true }

});

// Mismo cambio realizado que en playlist, mostrar id como texto y ocultar los campos de "_id" y "_v" en el JSON.

historialSchema.set("toJSON", { transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});


const Historial = mongoose.model("Historial", historialSchema);

module.exports = Historial;