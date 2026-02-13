const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathName = parsedUrl.pathname;

    res.writeHead(404, { 'Content-type': 'application/json' });
    res.end(JSON.stringify({
        error: 'Not Found',
        message: 'The requested resource was not found in the server.'
    }))
})

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`🌽 Bob's Corn server running on port ${PORT}`);
})