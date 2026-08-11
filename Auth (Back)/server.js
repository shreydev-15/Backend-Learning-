// POST /register => Register a new user
// POST /login => Login a user
// GET /user => Get user information (protected route)
//GET /logout => Logout a user 


require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");

const PORT = 6005;

connectDB();




app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});






