const express = require("express");
const cors = require('cors');
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/task');
const userRoutes = require('./routes/user');

const app = express();
app.use(express.json());
app.use(cors());


connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/auth', taskRoutes);
app.use('/api/user', userRoutes);

app.get("/",(req,res)=>{
    res.json({message:'Backend is running'});
});

const Port = process.env.Port || 5000;
app.listen(Port,()=>{
    console.log(`server is running on port ${Port}`);
});