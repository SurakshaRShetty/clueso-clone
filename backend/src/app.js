import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";

const app = express();


app.use(cors());
app.use(express.json()); 

app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes);

export default app;
