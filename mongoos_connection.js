import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();


async function connectDB(params) {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log ("mongo connected");
    }
    catch( err){
        console.log(err);
    }
    
}
connectDB();




// 1. Load environment variables
// 2. Create async function
// 3. Call connectDB()
// 4. await waits for MongoDB connection
// 5. If success → print "MongoDB Connected"
// 6. If failure → print error



// // // getting-started.js
// // const mongoose = require('mongoose');

// // main().catch(err => console.log(err));

// // async function main() {
// //   await mongoose.connect('mongodb://127.0.0.1:27017/test');

//   // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
// }