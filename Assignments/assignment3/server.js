
const http = require('http');

const server = http.createServer((req, res) => {

    // Custom header
    res.setHeader('Cache-Control', 'no-store');

    // Route 1: Home page
    if (req.url === '/' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        res.end("Hello! Welcome to Node.js Server");
    }

    // Route 2: About page
    else if (req.url === '/about' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/html',
            'X-Custom-Header': 'FSD-Practical'
        });

        res.end(`
            <html>
                <body>
                    <h1>About Us</h1>
                    <p>This is the About Page.</p>
                </body>
            </html>
        `);
    }

    // Route 3: Server information
    else if (req.url === '/info' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            server: "Node.js",
            method: req.method,
            url: req.url,
            status: 200
        }));
    }

    // Route 4: 404 Error
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end("404 - Page Not Found");
    }

});

// Start server
server.listen(3000, () => {
    console.log("Server running on port 3000");
    console.log("URL: http://localhost:3000");
});
