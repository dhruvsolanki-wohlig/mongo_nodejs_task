import mongoose from 'mongoose';
// import mongoose from 'mongoose';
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
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        min: 18
    },

    role: {
        type: String,
        enum: ['Developer', 'MLOps', 'Backend']
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User", userSchema);

async function createUser() {

    const payload = {
        name: "Dhruv",
        age: 22,
        role: "Developer"
    };

    const user = await User.create(payload);

    console.log(user);
}

createUser();