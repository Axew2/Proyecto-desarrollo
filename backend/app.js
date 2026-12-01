const express = require("express");
const servicioArtistas= require("./Servicios/servicio.artistas")
const RepositorioArt= require("./repositorios/repo.artistas"); 
const crearrouterart =require ("./rutas/artistas");
const repositorio = new RepositorioArt();
const servicio = new servicioArtistas(repositorio);
const artistas =crearrouterart(servicio);
const repousuarioss = require("./repositorios/repo.usuarios");
const sauthh = require("./Servicios/servicio.auth");
const crauth = require("./rutas/auth");
const repoplaylists = require("./repositorios/repo.playlists");
const splaylists = require("./Servicios/servicio.playlists");
const crouterplay = require("./rutas/playlists");
const repohistorial = require("./repositorios/repo.historial");
const shistorial = require("./Servicios/servicio.historial");
const crouterhistorial = require("./rutas/historial");
const repousuarios = new repousuarioss();
const sauth = new sauthh(repousuarios);
const auth = crauth(sauth);
const app = express();
const repoplay = new repoplaylists();
const servplay = new splaylists(repoplay);
const playlists = crouterplay(servplay);
const repohist = new repohistorial();
const servhist = new shistorial(repohist);
const historial = crouterhistorial(servhist);
app.use((req, res, next) => { console.log(`${req.method} ${req.originalUrl}`); next(); });
app.use(express.json());
app.use("/api/auth", auth);
app.use( "/api/artistas", artistas);
app.use("/api/playlists", playlists);
app.use("/api/historial", historial);
app.use((req, res, next) => {
    const error = new Error("Ruta no encontrada.");
    error.status = 404;
    next(error);
});
app.use((error, req, res, next) => {
    console.error(error);
    if (error.type === "entity.parse.failed")
    {
        return res.status(400).json({ error: "El JSON enviado no tiene un formato válido." });
    }

    if (error.name === "ValidationError" || error.name === "CastError")
    {
        return res.status(400).json({
            error: "Los datos enviados no son válidos."
        });
    }

    if (error.code === 11000)
    {
        return res.status(409).json({
            error: "Ya existe un registro con esos datos."
        });
    }

    const estado = error.status || 500;
    const mensaje = estado >= 500 ? "Error interno del servidor." : error.message;
    return res.status(estado).json({ error: mensaje });
});
module.exports = app;