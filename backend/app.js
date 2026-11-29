const express = require("express");
/* artistas */
const serverArtistas= require("./Servicios/servicio.artistas")
const RepositorioArt= require("./repositorios/repo.artistas"); 
const crearrouterart =require ("./rutas/artistas");
const repositorioArt = new RepositorioArt();
const servicioart = new serverArtistas(repositorioArt);
const artistas =crearrouterart(servicioart);
/*--------*/
const verificarToken = require("./middlewares/autenticacion");
const repousuarioss = require("./repositorios/repo.usuarios");
const sauthh = require("./Servicios/servicio.auth");
const crauth = require("./rutas/auth");
const repousuarios = new repousuarioss();
const sauth = new sauthh(repousuarios);
const auth = crauth(sauth);
const app = express();
/*canciones*/
const RepositorioCancion=require("./repositorios/repo.cancion");
const serverSong = require("./Servicios/servicio.cancion")
const crearrouterSong = require("./rutas/cancion")
const reposong = new RepositorioCancion();
const servicioSong = new serverSong(reposong);
const canciones = crearrouterSong(servicioSong);
/*------*/
const ErrorHTTP = require("./Errores/errores")
const Logger = require("./middlewares/logger")
/*Historial*/
const RepositorioHistorial=require("./repositorios/repo.historial");
const shistorial =require("./Servicios/servicio.historial");
const CrearrouterHistory =require("./rutas/historial")
const repohistorial = new RepositorioHistorial();
const servicioHistorial = new shistorial(repohistorial);
const historial = CrearrouterHistory(servicioHistorial);
/*-------*/
/* playlists*/
const RepositorioPlaylist=require("./repositorios/repo.playlists");
const splaylist = require("./Servicios/servicio.playlists")
const CrearrouterPlaylist = require ("./rutas/playlist")
const repoplaylists = new RepositorioPlaylist()
const servicioPlaylists = new splaylist(repoplaylists);
const playlists = CrearrouterPlaylist(servicioPlaylists);
/*-------*/
app.use(express.json());
app.use(Logger)
app.use("/api/auth", auth);
app.use("/api/artistas", artistas);
app.use("/api/canciones", canciones);
app.use("/api/historial", historial);
app.use("/api/playlists", playlists)
app.get("/api/prueba-auth", verificarToken, (req, res) => { res.status(200).json({ mensaje: "Token válido", usuarioId: req.usuario.id }); });
app.use((req,res,next)=>{
    const error= new ErrorHTTP("Ruta no encontrada", 404)
    next(error);
})
app.use((error, req, res, next) => {
    console.error(error);
    if(error.name === "CastError"){
        res.status(400)
        res.json({error: "Identificador inválido"})
        return 
    }
    if(error.name === "ValidationError"){
        res.status(400)
        res.json({error: "Datos inválidos"})
        return
    }
    if(error.code == 11000){
        res.status(409)
        res.json({error: "Datos ya existentes"})
        return 
    }
    const estado = error.status || 500;
    const mensaje = estado >= 500 ? "Error interno del servidor." : error.message;
    return res.status(estado).json({ error: mensaje });
});
module.exports = app;