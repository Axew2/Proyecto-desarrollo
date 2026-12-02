const express = require("express");
const serverArtistas = require("./Servicios/servicio.artistas");
const RepositorioArt = require("./repositorios/repo.artistas");
const crearrouterart = require("./rutas/artistas");
const RepositorioCancion = require("./repositorios/repo.cancion");
const serverSong = require("./Servicios/servicio.cancion");
const crearrouterSong = require("./rutas/cancion");
const repousuarioss = require("./repositorios/repo.usuarios");
const sauthh = require("./Servicios/servicio.auth");
const crauth = require("./rutas/auth");
const repoplaylists = require("./repositorios/repo.playlists");
const splaylists = require("./Servicios/servicio.playlists");
const crouterplay = require("./rutas/playlists");
const repohistorial = require("./repositorios/repo.historial");
const shistorial = require("./Servicios/servicio.historial");
const crouterhistorial = require("./rutas/historial");
const Logger = require("./middlewares/logger");
const app = express();
const repositorio = new RepositorioArt();
const servicio = new serverArtistas(repositorio);
const artistas = crearrouterart(servicio);
const reposong = new RepositorioCancion();
const servicioSong = new serverSong(reposong);
const canciones = crearrouterSong(servicioSong);
const repousuarios = new repousuarioss();
const sauth = new sauthh(repousuarios);
const auth = crauth(sauth);
const repoplay = new repoplaylists();
const servplay = new splaylists(repoplay);
const playlists = crouterplay(servplay);
const repohist = new repohistorial();
const servhist = new shistorial(repohist);
const historial = crouterhistorial(servhist);
app.use(Logger);
app.use(express.json());
app.use("/api/auth", auth);
app.use("/api/artistas", artistas);
app.use("/api/canciones", canciones);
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
        return res.status(400).json({
            error: "El JSON enviado no tiene un formato válido."
        });
    }
    if (error.name === "ValidationError" || error.name === "CastError")
    {
        return res.status(400).json({
            error: "Los datos enviados no son validos."
        });
    }
    if (error.code === 11000)
    {
        return res.status(409).json({
            error: "Ya existe un registro con esos datos."
        });
    }
    const estado = error.status || 500;
    const mensaje = estado >= 500
        ? "Error interno del server."
        : error.message;

    return res.status(estado).json({ error: mensaje });
});
module.exports = app;