const http = require("node:http");

const server = http.createServer((request, response) => {
    response.writeHead(200, {"Content-Type": "text/html"});
    response.end("Hola mundo!");
});

server.listen(3000, () => {
    console.log(`Node.js está escuchando en http://localhost:${server.address().port}`);
});
