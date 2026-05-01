// require('dotenv').config()
// const MongoDB = require('./db/connect');
// const product = require('./models/product')
// const productJson = require('./products.json')

// const start = async() => {
//     try {
//         await MongoDB(process.env.MONGO_URI)
//         await product.create(productJson);
//         console.log('success');
        
//     } catch (error) {
//         console.log(error);
        
//     }
// }

// start()

require('dotenv').config();

const connectDB = require('./db/connect');
const Product = require('./models/product');
const productJson = require('./products.json');

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);

        // पहले पुराना data delete कर दो (optional but recommended)
        await Product.deleteMany();

        // insert data
        await Product.insertMany(productJson);

        console.log("Data inserted successfully ✅");
        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

start();