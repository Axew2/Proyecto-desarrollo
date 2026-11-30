const express = require("express")
const verificar = require ("../middlewares/autenticacion")
function CrearrotuerHistory(servicio){
const router = express.Router();
     router.get("/",verificar, async(req, res,next) => {
        try{
        const lista = await servicio.listar(req.usuario.id); 
        res.json(lista)
        }catch(error){
          next(error);
        }

    }); 
    router.post("/",verificar, async(req,res,next)=>{
        try {
            const registrar =await servicio.registrar(req.body.cancionId, req.body.titulo, req.body.artista, req.body.album, req.usuario.id)
            res.status (201)
            res.set("Location", "/api/historial/" + registrar._id);
            res.json(registrar)
        }catch(error){
            next(error);
        }
    })
    router.get("/:id", verificar, async(req,res,next)=>{
        try{
            const buscar = await servicio.buscar(req.params.id, req.usuario.id)
            res.status (200)
            res.json(buscar)
        }catch(error){
            next(error)
        }
    })
    return router;
}
module.exports= CrearrotuerHistory;