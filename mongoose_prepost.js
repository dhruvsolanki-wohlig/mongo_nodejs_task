import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();


// connect the database 
async function connectDB() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

    }
    catch (err) {

        console.log(err);

    }

}

connectDB();


// user scemaa 
const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    }

});



// pre save hook runs before saving document
// userSchema.pre("save", async function(next) {
userSchema.pre("save", async function() {

    console.log("Pre Hook Running...");

    // this Prevent re-hashing if password not modified
    if (!this.isModified("password")) {
        return next();
    }

    // Hash password
    this.password = await bcrypt.hash(this.password, 10);

    // next();

});


// post save hook that runs after saving document
userSchema.post("save", function(doc) {

    console.log("Post Hook Running...");
    console.log("User Saved Successfully");

    console.log(doc);

});



const User = mongoose.model("User", userSchema);



//using create and inseritng user fucntion
async function createUser() {

    try {

        const newUser = new User({

            username: "dhruv",
            password: "mypassword123"

        });

        const savedUser = await newUser.save();

        console.log("\nSaved User In MongoDB:");
        console.log(savedUser);

    }
    catch (err) {

        console.log(err);

    }
}


// finall run dunctionnn
createUser();


//// using next with async gave error 
////. [Running] node "/Users/dhruv.solanki/Documents/mongo_nodejs_task/mongoose_prepost.js"



// ◇ injected env (1) from .env // tip: ⌘ custom filepath { path: '/custom/path/.env' }
// Pre Hook Running...
// TypeError: next is not a function
//     at model.<anonymous> (file:///Users/dhruv.solanki/Documents/mongo_nodejs_task/mongoose_prepost.js:59:5)
//     at async Kareem.execPre (/Users/dhruv.solanki/Documents/mongo_nodejs_task/node_modules/kareem/index.js:61:24)
//     at async model.$__save (/Users/dhruv.solanki/Documents/mongo_nodejs_task/node_modules/mongoose/lib/model.js:397:5)
//     at async model.save (/Users/dhruv.solanki/Documents/mongo_nodejs_task/node_modules/mongoose/lib/model.js:667:5)
//     at async createUser (file:///Users/dhruv.solanki/Documents/mongo_nodejs_task/mongoose_prepost.js:92:27)
// MongoDB Connected


// so removing the next 


//async function() → use await and do not use next()   OR       function(next) → use next() manually and avoid async/await