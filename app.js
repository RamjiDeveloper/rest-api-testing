const express = require('express');
const connectDB = require('./db/connect')
require("dotenv").config();
const app = express()
const PORT = process.env.PORT || 3000
const product_routes = require("./routes/products")

app.get('/', (req, res) => {
    res.send('Hi I am Live')
})

//middleware or to set router

app.use('/api/products', product_routes)


const start = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log(`Server is running http://localhost:${PORT}`);
            
        })
    } catch (error) {
        console.log(error);
        
    }
}

start();