import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();




async function connectDB() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("Mongo Connected");

    }
    catch (err) {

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



// usingg create operation and inserting the data  

async function createUser() {

    try {

        const payload = {

            name: "Dhruv",
            age: 22,
            role: "Developer"

        };

        const user = await User.create(payload);

        console.log("creating (basically insertitnng)");
        console.log(user);

    }
    catch (err) {

        console.log(err);

    }

}




// reading all the users 


async function getAllUsers() {

    try {

        const users = await User.find();

        console.log("reading all");
        console.log(users);

    }
    catch (err) {

        console.log(err);

    }

}


// lets read the singke usere


async function getSingleUser() {

    try {

        const user = await User.findOne({
            name: "Dhruv"
        });

        console.log("reading single ");
        console.log(user);

    }
    catch (err) {

        console.log(err);

    }

}


// update the usersss


async function updateUser() {

    try {

        const updatedUser = await User.findOneAndUpdate(

            { name: "Dhruv" },

            {
                age: 25,
                role: "Backend"
            },

            {
                new: true
            }

        );

        console.log("update");
        console.log(updatedUser);

    }
    catch (err) {

        console.log(err);

    }

}




// delete the user

async function deleteUser() {

    try {

        const deletedUser = await User.findOneAndDelete({
            name: "Dhruv"
        });

        console.log("delte  ");
        console.log(deletedUser);

    }
    catch (err) {

        console.log(err);

    }

}



//running the curd opewration sequesntiallly 

async function runCRUD() {

    await createUser();

    await getAllUsers();

    await getSingleUser();

    await updateUser();

    await deleteUser();

}

runCRUD();