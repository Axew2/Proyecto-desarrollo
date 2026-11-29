const express =require("express");
const verificar = require("../middlewares/autenticacion")
function CrearrouterPlaylist (servicio){
const router =express.router();
    router.get("/", verificar, async(req,res,next)=>{
        try{
            const listar = await servicio.listar(req.ususario.id)
            res.json(listar)
        }catch(error){
            next (error)
        }
    })
    router.get("/:id", verificar, async(req,res,next)=>{
        try{
            const buscar = await servicio.buscar(req.params.id, req.ususario.id)
            res.json(buscar)
        }catch(error){
            next (error)
        }
    })
    router.post("/", verificar, async(req,res,next)=>{
        try{
            const crear = await servicio.crear(req.body.titulo, req.body.canciones, req.ususario.id)
            res.status(201)
            res.set("Location", "/api/playlists/" + crear._id)
            res.json(crear)
        }catch(error){
            next(error)
        }
    })
    router.put("/:id", verificar, async(req,res,next)=>{
        try {
            const editar = await servicio.editar(req.params.id, req.ususario.id, req.body);
            res.json(editar)
        }catch(error){
            next(error)
        }
    })
    router.delete("/:id", verificar, async(req,res,next)=>{
        try{
            await servicio.eliminar(req.params.id, req .ususario.id)
            res.status(204)
            res.send()
        }catch(error){
            next(error)
        }
    })

    return router;
}
module.exports = CrearrouterPlaylist;