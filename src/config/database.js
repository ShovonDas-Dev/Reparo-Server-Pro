
import { MongoClient } from "mongodb";

let client;
let db;
let connecting;

export const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  try {
    if (!connecting) {
      client = new MongoClient(process.env.MONGODB_URI);
      connecting = client.connect();
    }
    await connecting;

    db = client.db(process.env.DB_NAME || "Reparo");

    console.log("MongoDB Connected Successfully");

    return db;
  } catch (error) {
    connecting = null;
    client = null;
    throw error;
  }
};

export const getDB = () => {
  if (!db) throw new Error("Database is not connected");

  return db;
};
