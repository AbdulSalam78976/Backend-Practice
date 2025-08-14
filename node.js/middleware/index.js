

const express = require("express");
require('dotenv').config();//to use env variables
const app = express();
app.use(express.json());//used to parse JSON data sent in the request body

const {requestLogger,checkTime}=require('./middlewares');


/*Middleware is software that acts as a bridge between two or more separate systems, 
applications, or services to help them communicate and work together effectively. 
In Express.js, middleware functions handle tasks like:

Parsing JSON or form data (express.json(), express.urlencoded())

Authenticating users

Logging requests

Handling errors


🔄 Types of Middleware:
Authentication Middleware – verifies users (e.g., JWT, OAuth)

Logging Middleware – logs requests/responses

Error Handling Middleware – catches and processes errors

Data Parsing Middleware – parses incoming data (e.g., body-parser)

Session Middleware – handles user sessions and cookies


*/
// Middleware
const checkToken = (req, res, next) => {
  if(req.query.token===process.env.myToken){
    next();
  }
  else{
    return res.status(401).send("Unauthorized");
  }
  
};
//app level middleware , it will first check the token and then allow access to the routes
app.use(requestLogger);
app.use(checkToken);
app.use(checkTime);


app.get("/", (req, res) => {
    res.send("Welcome to the Home Page!");
});

app.get("/about", (req, res) => {
    res.send("This is the About Page.");
});
app.post('/login',checkTime, (req, res) => {
    // Handle login logic
   console.log(req.body);
   res.send('Login successful');
  });

app.listen(process.env.PORT, () => {
    console.log("Server is running at http://localhost:3000");
});