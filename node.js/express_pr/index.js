const express = require("express");
const app = express();
app.use(express.json());//used to parse JSON data sent in the request body




app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});

// Route: Home Page
app.get("/", (req, res) => {

    res.send("Welcome to the Home Page!");
});

// Route: About Page
app.get("/about", (req, res) => {
    res.send("This is the About Page.");
});

// Route: Users Page
app.get("/users", (req, res) => {
    res.status(200).json([
        { name: "Alice", age: 25 },
        { name: "Bob", age: 30 },
        { name: "Charlie", age: 35 },
    ]);
});
// Route: Contact Page
app.get("/contact", (req, res) => {
    res.send("Contact us at: contact@example.com");
});







 //get method but using params
  app.get('/products/:id', (req, res) => {
    // Handle product listing logic

    let id = req.params.id;
    console.log(req.params);
    console.log(id);
    res.send('List of products');
  });

// post method but using body
app.post('/login', (req, res) => {
    // Handle login logic
   console.log(req.body);

   if(req.body.email === 'admin' && req.body.password === 'admin123'){
    res.status(200).send('Login successful');
    return;
   }
   else{
    res.status(401).send('Invalid credentials');
    return;
   }
  });
  


 //post method but using query
  app.post('/register', (req, res) => {

    // Handle registration logic
    let name = req.query.name;
    console.log(req.query);
    res.send('Registration successful');
  });
 
  //post method but using params
  app.post('/product/id', (req, res) => {
    // Handle product creation logic
    console.log(req.params);
    res.send('Product detelted successfully');
  });






/*USE CASES FOR req.body
=======================================
- POST /register         --> Submit name, email, and password
- POST /login            --> Send email and password for authentication
- POST /feedback         --> Submit feedback form data
- POST /product/add      --> Add new product details (name, price, description)
- POST /contact          --> Send message and contact info

=======================================
USE CASES FOR req.query
=======================================
- POST /products?category=electronics&sort=price
    --> Filter products by category, sort by price
- POST /search?term=mobile&page=2
    --> Search with keyword and pagination
- POST /users?active=true
    --> Get list of active users
- POST /orders?date=2023-07-01
    --> Filter orders by date
- POST /logs?debug=true
    --> Enable debug mode or extra info

=======================================
USE CASES FOR req.params
=======================================
- POST /users/123/order
    --> Create a new order for user with ID 123
- POST /posts/99/comment
    --> Add a comment to post with ID 99
- POST /students/45/marks
    --> Submit marks for student with ID 45
- POST /projects/10/files
    --> Upload files to project with ID 10
- POST /invoices/555/pay
    --> Pay invoice with ID 555  */
