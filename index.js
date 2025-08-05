const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const { readFile } = require('./helpers/readFile');

http.createServer(async (req, res) => {
    if (req.url === '/' && req.method === "GET") {
        const html = await readFile('pages', 'index.html');
        res.writeHead(200, { "content-type": "text/html" });
        res.end(html);

    } else if (req.url === '/api/users' && req.method === "GET") {
        const users = await readFile('db', 'users.json');
        res.writeHead(200, { "content-type": "application/json" });
        res.end(users);

    } else if (req.url.match(/^\/api\/users\/\d+$/) && req.method === "GET") {
        const id = req.url.split('/').pop();
        const usersData = await readFile('db', 'users.json');
        const users = JSON.parse(usersData);
        const user = users.find(us => us.id == id);

        if (user) {
            res.writeHead(200, { "content-type": "application/json" });
            res.end(JSON.stringify(user));
        } else {
            const html = await readFile('pages', 'error.html');
            res.writeHead(404, { "content-type": "text/html" });
            res.end(html);
        }

    } else {
        const html = await readFile('pages', 'error.html');
        res.writeHead(404, { "content-type": "text/html" });
        res.end(html);
    }
})
.listen(3000, () => console.log('Server is Running'));
