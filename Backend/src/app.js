import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createServer } from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectToDatabase from "./db/db.js";
connectToDatabase();

// import { initializeSocket } from "./src/socket.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const server = createServer(app);
// initializeSocket(server);

app.get("/", (req, res) => {
    res.send("Server is healthy 🍀");
});

import projectRoutes from "./routes/project.route.js";
import userRouter from "./routes/user.route.js";
import demoRouter from "./routes/demo.route.js";

app.use("/api/demo", demoRouter);
app.use("/api/users", userRouter);
app.use("/api/projects", projectRoutes);

const PORT = process.env.PORT || 3002;

server.listen(PORT, () => console.log(`Terminal backend running http://localhost:${PORT}`));
