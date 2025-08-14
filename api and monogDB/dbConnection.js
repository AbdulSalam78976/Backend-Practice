const { MongoClient } = require('mongodb/mongodb');

const uri = 'mongodb://localhost:27017'; // or your Mongo URI
const client = new MongoClient(uri);

let db = null;

async function connectToDB() {
  if (!db) {
    await client.connect();
    // Get a reference to the 'SchoolDB' database and 'students' collection
    db = client.db('SchoolDB');
    console.log('✅ Connected to MongoDB');
  }
  return db;
}

module.exports = connectToDB;
