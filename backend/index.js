const express = require("express");
const authRoutes = require('./src/routes/auth.routes')
const dotenv = require('dotenv');

dotenv.config();

//import db

const app = express();

//middleware
app.use(express.json());
//cookie parser here--------


//routes
app.use('/api/v1/auth', authRoutes);
//app.use('/api/v1/trade', tradeRoutes);
//app.use('/api/v1/balance', balanceRoutes);
//app.use('/api/v1/market', marketRoutes);

//start server
app.listen(5000, () => {
    console.log(`Server running at port 5000`);
})