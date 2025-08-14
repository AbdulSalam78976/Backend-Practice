// Importing the built-in 'http' module using CommonJS syntax
const http = require("http");

// Creating the HTTP server
const server = http.createServer((req, res) => {
    
    // Route: Home Page
    if (req.url === "/") {
        res.statusCode = 200; // OK
        res.setHeader("Content-Type", "text/plain");
        res.end("Welcome to our Node.js server!");
    }

    // Route: About Page - Returns JSON data
    else if (req.url === "/about") {
        const about = {
            name: "Shubham Kumar",
            age: 22,
            profession: "Full-Stack Developer",
            skills: ["JavaScript", "Node.js", "React", "MongoDB"],
            address: {
                city: "Pune",
                state: "Maharashtra",
                country: "India"
            }
        };

        res.statusCode = 200; // OK
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(about)); // Send JSON string
    }

    // Route: Contact Page
    else if (req.url === "/contact") {
        res.statusCode = 200; // OK
        res.setHeader("Content-Type", "text/plain");
        res.end("Contact us at: support@example.com");
    }

    // Route: Any other (Not Found)
    else {
        res.statusCode = 404; // Not Found
        res.setHeader("Content-Type", "text/plain");
        res.end("404 - Page Not Found");
    }
});

// Starting the server on port 8000
server.listen(8000, () => {
    console.log("Server is running at http://localhost:8000");
});
