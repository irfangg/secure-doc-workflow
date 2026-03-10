import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { redis } from "./config/redis.js";
import authRoutes from "./routes/authRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import workflowRoutes from "./routes/workflowRoutes.js";
import workflowQueryRoutes from "./routes/workflowQueryRoutes.js";
import workflowHistoryRoutes from "./routes/workflowHistoryRoutes.js";
import templateRoutes from "./routes/templateRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads/documents"));

app.use("/api/auth", authRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/workflows", workflowRoutes);
app.use("/api/workflows", workflowQueryRoutes);
app.use("/api/workflows", workflowHistoryRoutes);


app.get("/health", async (req, res) => {
  res.json({
    status: "ok",
    message: "Secure Document Workflow API running"
  });
});

async function startServer() {
  await connectDB();

  app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });
}

startServer();