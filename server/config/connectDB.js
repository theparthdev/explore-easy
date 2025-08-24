import mongoose from "mongoose";

export default async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(
      `MongoDB Connected !!! Host: ${conn.connection.host} !!! Database: ${conn.connection.name}`
    );
  } catch (error) {
    console.log("MongoDB Connection Failed !!! Error: ", error.message);
    process.exit(1);
  }
}
