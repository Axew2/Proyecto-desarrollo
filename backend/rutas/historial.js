const express = require("express");
const veritoken = require("../middlewares/autenticacion");

function crouterhistorial(shistorial)
{
    const router = express.Router();

    router.use(veritoken);


    // Bastante intuitivo, como el código anterior de playlists, get lo que hace es obtener el historial 
    // del usuario autenticado por el token.
    router.get("/", async(req, res, next) => {
        try
        {
            const historial = await shistorial.listar(req.usuario.id);
            return res.status(200).json(historial);
        }
        catch (error)
        {
            next(error);
        }
    });

    // Permite consultar una reproducción específica gracias al "/:id".
    router.get("/:id", async(req, res, next) => {
        try
        {
            const reproduccion = await shistorial.buscar( req.params.id, req.usuario.id );
            return res.status(200).json(reproduccion);
        }
        catch (error)
        {
            next(error);
        }
    });

    // Aquí lo que hace este método Post es registrar las nuevas canciones que escuche y las ancle al usuario del token.
    router.post("/", async(req, res, next) => {
        try
        {
            const { cancionId, titulo, artista, album } = req.body || {};
            const historial = await shistorial.registrar(cancionId, titulo, artista, album, req.usuario.id);
            return res.status(201).location(`/api/historial/${historial.id}`).json(historial);
        }
        catch (error)
        {
            next(error);
        }
    });


    return router;
}

module.exports = crouterhistorial;
