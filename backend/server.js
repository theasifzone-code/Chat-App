import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/db.js"
import userRoutes from "./routes/user.route.js"
import cors from "cors";
// Load environment variables
dotenv.config()
const app = express();
const PORT = process.env.PORT || 5000

// middleware
app.use(cors())
app.use(express.json())
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "Server running successfully" });
});

app.use("/api/users", userRoutes);

app.listen(PORT,()=> {
    console.log(`server running at ${PORT}`)
})