
const { MongoClient } = require('mongodb');

// MongoDB connection URL
const url = 'mongodb://127.0.0.1:27017';

const client = new MongoClient(url);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("Connected to MongoDB");

        // Create database and collection
        const db = client.db('college');
        const students = db.collection('students');

        // 1. CREATE - Insert document
        await students.insertOne({
            id: 1,
            name: "Nitya",
            age: 20,
            course: "CSE"
        });

        console.log("Student inserted successfully");

        // 2. READ - Display documents
        const data = await students.find().toArray();
        console.log("Student Records:", data);

        // 3. UPDATE - Update document
        await students.updateOne(
            { id: 1 },
            { $set: { age: 21 } }
        );

        console.log("Student updated successfully");

        // 4. DELETE - Delete document
        await students.deleteOne({ id: 1 });

        console.log("Student deleted successfully");

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

main();
