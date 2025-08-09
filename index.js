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
    } else if (req.url.startsWith('/api/users') && req.method === "GET") {
    const urlObj = new URL(req.url, `http://${req.headers.host}`);
    const sortOrder = urlObj.searchParams.get("sort");

    const users = JSON.parse(await readFile('db', 'users.json'));

    if (sortOrder) {
        users.sort((a, b) => {
            if (sortOrder === 'asc') {
                return a.age - b.age;
            } else if (sortOrder === 'desc') {
                return b.age - a.age;
            }
            return 0;
        });
    }

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(users));
    } else if (req.url === '/api/users' && req.method === "POST") {
        let data = "";
        req.on('data', chunk => {
            data += chunk;
        });

        req.on('end', async () => {
            try {
                const body = JSON.parse(data);
                const requiredFields = ["name", "age", "email", "password"];
                const hasAllFields = requiredFields.every(field => body[field]);

                if (!hasAllFields) {
                    res.writeHead(400, { "content-type": "application/json" });
                    return res.end(JSON.stringify({ error: "Missing required fields: name, age, email, password" }));
                }

                const users = JSON.parse(await readFile('db', 'users.json'));
                const exists = users.some(user => user.email === body.email);
                if (exists) {
                    res.writeHead(409, { "content-type": "application/json" });
                    return res.end(JSON.stringify({ error: "User with this email already exists" }));
                }

                body.id = Date.now().toString();
                users.push(body);

                await fs.writeFile(
                    path.join(__dirname, 'db', 'users.json'),
                    JSON.stringify(users, null, 2)
                );

                res.writeHead(201, { "content-type": "application/json" });
                res.end(JSON.stringify(body));

            } catch (err) {
                res.writeHead(500, { "content-type": "application/json" });
                res.end(JSON.stringify({ error: "Invalid JSON or server error" }));
            }
        });
    } else if (req.url.match(/^\/api\/users\/[^/]+$/) && req.method === "PATCH") {
            const id = req.url.split('/').pop();
            let body = '';
            req.on('data', chunk => body += chunk);
            req.on('end', async () => {
                try {
                    const updates = JSON.parse(body);
                    const usersData = await readFile('db', 'users.json');
                    const users = JSON.parse(usersData);
                    const user = users.find(u => u.id === id);

                    if (!user) {
                        res.writeHead(404, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ message: "User not found" }));
                        return;
                    }

                    Object.assign(user, updates);
                    await fs.writeFile(path.join(__dirname, 'db', 'users.json'), JSON.stringify(users, null, 2));
                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify(user));
                } catch (err) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Invalid JSON" }));
                }
            });

    } else if (req.url.match(/^\/api\/users\/[^/]+$/) && req.method === "DELETE") {
        const id = req.url.split('/').pop();
        const usersData = await readFile('db', 'users.json');
        const users = JSON.parse(usersData);

        const index = users.findIndex(user => user.id === id);

        if (index === -1) {
            res.writeHead(404, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: "User not found" }));
        } else {
            users.splice(index, 1);
            await fs.writeFile('db/users.json', JSON.stringify(users, null, 2));
            res.writeHead(200, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: `User ${id} deleted` }));
        }
     } else {
        const html = await readFile('pages', 'error.html');
        res.writeHead(404, { "content-type": "text/html" });
        res.end(html);
    }
})
.listen(3000, () => console.log('Server is Running'));
