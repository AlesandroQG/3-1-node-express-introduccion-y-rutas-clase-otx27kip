const http = require("node:http");
const url = require("node:url");

const server = http.createServer((request, response) => {
    const parseUrl = url.parse(request.url);
    const path = parseUrl.pathname;
    console.log(parseUrl);
    response.writeHead(200, {" Content-Type": "text/html; charset=UTF-8 "});
    if (path === "/") {
        response.end("<h1>Hola soy la home</h1><a href='/about'>about</a>");
    } else if (path === "/about") {
        response.end("<h1>Hola soy about</h1><a href='/'>home</a>");
    } else {
        response.end("<h1>404 Página no encontrada</h1><a href='/'>volver</a>");
    }
});

server.listen(3000, () => {
    console.log(`Node.js routes está escuchando en http://localhost:${server.address().port}`);
});
