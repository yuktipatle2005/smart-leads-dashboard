import express from "express";
import cors from "cors";
import leadRoutes from "./routes/lead.routes";

import authRoutes from "./routes/auth.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/leads",leadRoutes);

export default app;