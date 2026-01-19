import express from "express";
import notesRoutes from "./routes/notesRoutes.js"
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

//FALLBACK
const PORT = process.env.PORT || 5001;

connectDB()

//middleware
app.use(express.json());

//Routes
app.use("/api/notes", notesRoutes);

app.listen(PORT, ()=>{
    console.log("Server Running on PORT: ", PORT);
})