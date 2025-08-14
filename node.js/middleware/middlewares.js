
// --- Custom Middleware ---
const requestLogger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware or route
};


// --- Custom Middleware Function ---
const checkTime = (req, res, next) => {
  const hour = new Date().getHours();
  if (hour >= 9 && hour <= 17) {
    console.log("Within working hours");
    next(); // Proceed to the route handler
  } else {
    res.send("Access only allowed during working hours (9 AM to 5 PM)");
  }
};

module.exports = {requestLogger, checkTime};