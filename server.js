const http = require("http");

// Create server
const server = http.createServer((req, res) => {
  // Set response type
  res.writeHead(200, { "Content-Type": "text/plain" });

  // Routing
  if (req.url === "/" && req.method === "GET") {
    res.end("Welcome to the Home Page");
  } 
  else if (req.url === "/about" && req.method === "GET") {
    res.end("This is the About Page");
  } 
  else if (req.url === "/contact" && req.method === "GET") {
    res.end("Contact us at: support@example.com");
  } 
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 - Page Not Found");
  }
});

// Port
const PORT = 3000;

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});