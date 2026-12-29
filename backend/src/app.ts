import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { doctorRoutes } from "./modules/doctors/doctor.routes.js";
import { errorHandler, notFound } from "./shared/middleware/errorHandler.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/doctors", doctorRoutes);

app.use(notFound);
app.use(errorHandler);