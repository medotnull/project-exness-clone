const express = require("express");
const authRoutes = require('./src/routes/auth.routes')
const dotenv = require('dotenv');

dotenv.config();

//import db

const app = express();

//middleware
app.use(express.json());

//routes

//start server
app.listen(5000, () => {
    console.log(`Server running at port 5000`);
})