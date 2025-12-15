const express = require("express");
const app = express();

app.get("/", (request, response) => {
    response.send("Hola mundo! EXPRESS");
});

app.listen(3000, () => {
    console.log(`Node.js está escuchando en http://localhost:3000`);
});
