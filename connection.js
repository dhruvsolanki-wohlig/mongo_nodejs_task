import { MongoClient, ServerApiVersion } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();



const uri = process.env.MONGO_URI;
console.log(process.env.MONGO_URI);
console.log("Mongo URI loaded:", uri);

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export async function runStableAPIConnect() {
  try {
    // Connect the client to the server (optional starting in v4.7)
    await client.connect();

    // Send a ping to confirm a successful connection
    const pingResult = await client.db('admin').command({ ping: 1 });
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!'
    );
         // Create / Use database
    const db = client.db("node_jsdb");

    // Create / Use collection
    const collection = db.collection("users");

    // Insert data (THIS creates DB + collection)
    const insertResult = await collection.insertOne({
      name: "Dhruv",
      age: 21,
      role: "Developer",
      createdAt: new Date()
    });
    const secondInsert = await collection.insertOne({
      name: "raj",
      age: 24,
      role: "mlops",
      createdAt: new Date()
    });

   console.log("Data inserted, ID:", insertResult.insertedId);
   console.log("second entry insertedID ", insertResult.secondInsert);



    return insertResult;

  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
runStableAPIConnect().catch(console.dir);
