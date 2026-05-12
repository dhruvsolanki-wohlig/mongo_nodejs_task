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