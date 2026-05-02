const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGODB_URI);

let db;

const connectDB = async () => {
  if (db) return db;

  await client.connect();
  db = client.db(); // uses DB from connection string
  console.log("Connected to MongoDB");
  return db;
};

module.exports = connectDB; 