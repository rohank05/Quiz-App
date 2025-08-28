import express from "express";
import authRoutes from "./routes/auth.js";



const app = express();

app.use("/auth", authRoutes)

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port ${process.env.PORT || 5000}`);
});