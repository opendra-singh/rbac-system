import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import eventsRoutes from "./routes/eventsRoutes.js"
import { PermissionModel } from "./models/Permission.js";
import { RoleModel } from "./models/Role.js";

connectDB();
const app = express();
dotenv.config();
app.use(express.json());

app.get("/", async (req, res) => {

  res.sendFile(process.cwd() + '/src/view/index.html');
});

app.use("/", authRoutes)
app.use("/admin", adminRoutes)
app.use("/events", eventsRoutes)

app.listen(process.env.PORT);
