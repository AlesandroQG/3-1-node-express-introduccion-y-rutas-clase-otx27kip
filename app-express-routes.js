const express = require("express");
const app = express();

app.get("/", (request, response) => {
    response.send("<h1>Hola soy la home</h1><a href='/about'>about</a>");
});

app.get("/about", (request, response) => {
    response.send("<h1>Hola soy about</h1><a href='/'>home</a>");
});

app.use((request, response) => {
    response.status(404).send("<h1>404 Página no encontrada</h1><a href='/'>volver</a>");
});

app.listen(3000, () => {
    console.log(`Node.js está escuchando en http://localhost:3000`);
});
