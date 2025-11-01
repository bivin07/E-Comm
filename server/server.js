const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require("path");  

const router = require('./Router/router')
const server=express();

server.use(cors());
server.use(express.json());


server.get('/test', (req, res) => {
  res.json({ message: 'Test working ✅' });
});

const PORT = process.env.PORT || 3000;

const mongoURI= process.env.MONGO_URI 

server.use('/api', router); 

server.use("/uploads", express.static(path.join(__dirname, "uploads")));


mongoose.connect(mongoURI) 



.then(()=>{
    server.listen(PORT,()=>{
        console.log(`server running at the port ${PORT}`)
    });


})
    .catch((err)=>{
       console.log('Mongodb connection error',err)
    
}) 

