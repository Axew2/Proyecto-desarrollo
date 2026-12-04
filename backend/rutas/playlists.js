const express = require("express");
const veritoken = require("../middlewares/autenticacion");

function crouterplay(splaylists)
{
    const router = express.Router();

    router.use(veritoken);

    // Aclaración menor: Cuando solo se actúa con "/", es referente a las disponibles. Y con "/:id" se efectúa la busqueda sobre una en especifico que coincida con 
    // el id que indique el usuario autenticado.

    // Get sirve para enlistar las playlists del usuario del token.
    router.get("/", async(req, res, next) => {
        try
        {
            const playlists = await splaylists.listar(req.usuario.id);
            return res.status(200).json(playlists);
        }
        catch (error)
        {
            next(error);
        }
    });

    // La diferencia de este get con el anterior, es que este busca una playlist especifica, el anterior era una más general.
    router.get("/:id", async(req, res, next) => {
        try
        {
            const playlist = await splaylists.buscar(req.params.id, req.usuario.id);
            return res.status(200).json(playlist);
        }
        catch (error)
        {
            next(error);
        }
    });

    // Post sirve para crear una nueva palylist para el usuario.
    router.post("/", async(req, res, next) => {
        try
        {
            const {titulo, canciones} = req.body || {};
            const playlist = await splaylists.crear(titulo, canciones, req.usuario.id);
            return res.status(201).location(`/api/playlists/${playlist.id}`).json(playlist);
        }
        catch (error)
        {
            next(error);
        }
    });

    // Put lo que hace es que busca una playlist especifica (que ya tiene que existir) y actualiza su información.
    router.put("/:id", async(req, res, next) => {
        try
        {
            const playlist = await splaylists.reemplazar(req.params.id, req.usuario.id, req.body);
            return res.status(200).json(playlist);
        }
        catch (error)
        {
            next(error);
        }
    });

    // (Patch modificación realizada.) Patch puede modificar campos de una playlist sin reemplazar toda su info.
    router.patch("/:id", async(req, res, next) => {
        try
        {
            const playlist = await splaylists.editar(req.params.id, req.usuario.id, req.body);
            return res.status(200).json(playlist);
        }
        catch (error)
        {
            next(error);
        }
    });

    // Y delete, como su nombre lo dice, borra una playlist especifica que el usuario designe.
    router.delete("/:id", async(req, res, next) => {
        try
        {
            await splaylists.eliminar(req.params.id, req.usuario.id);
            return res.status(204).send();
        }
        catch (error)
        {
            next(error);
        }
    });


    return router;
}

module.exports = crouterplay;


// Cambio realizado en POST (30/11, 22:22), ahora al crear una playlist  Mongo DB geneera su identificador, devuelve 201 al crear una,
// y con location el server informa donde poder consultar eso con el GET.