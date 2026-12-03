// Servicio bastante deducible, se asegura de verificar que todos los datos cumplan con los estándares, si no lo hace, se le da
// una alerta de su respectivo error, cuando termina de verificar, efectua la acción. (dea, efectua la acción, ese lenguaje técnico).
const ErrorApp = require("../errores/ErrorApp");

class shistorial
{
    constructor(repohistorial)
    {
        this.repohistorial = repohistorial;
    }

    async registrar(cancionId, titulo, artista, album, usuarioId)
    {
        if ( typeof cancionId !== "string" || typeof titulo !== "string" || typeof artista !== "string" || !cancionId.trim() || !titulo.trim() || !artista.trim()
        )
        {
            throw new ErrorApp("Los datos de la reproducción son obligatorios.", 400);
        }
        if (album !== undefined && album !== null && typeof album !== "string")
        {
            throw new ErrorApp("El álbum debe ser un texto válido.", 400);
        }
        if (!usuarioId)
        {
            throw new ErrorApp("Usuario no autenticado.", 401);
        }
        const reproduccion = await this.repohistorial.registrar( cancionId.trim(), titulo.trim(), artista.trim(), album, usuarioId );
        return reproduccion;
    }
    async listar(usuarioId)
    {
        if (!usuarioId)
        {
            throw new ErrorApp("Usuario no autenticado.", 401);
        }
        const historial = await this.repohistorial.lpusuario(usuarioId);
        return historial;
    }
    async buscar(id, usuarioId)
    {
        if (!usuarioId)
        {
            throw new ErrorApp("Usuario no autenticado.", 401);
        }

        if (typeof id !== "string" || !/^[0-9a-fA-F]{24}$/.test(id))
        {
            throw new ErrorApp("El ID de la reproducción no es válido.", 400);
        }

        const reproduccion = await this.repohistorial.bpidusuario(id, usuarioId);

        if (!reproduccion)
        {
            throw new ErrorApp("Reproducción no encontrada.", 404);
        }

        return reproduccion;
    }
}
module.exports = shistorial;

/* Cambio realizado el (30-11); Añadadida la función de buscar que permite buscar que basicamente consiste en
consultar o buscar como dice el nombre vaya, información especifica mediante el ID que se le otorgue. Agregado al código 
la interacción con ErrorApp de igual manera para facilitar la muestra de errores y sus respectivos códigos.*/