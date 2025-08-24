import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./config/connectDB.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// connectDB
connectDB().then();

// Routes
import contactFormRoutes from "./routes/contactForm.routes.js";
app.use("/api", contactFormRoutes);

app.listen(PORT, () => {
  console.log("Server is running at port: ", PORT);
});
