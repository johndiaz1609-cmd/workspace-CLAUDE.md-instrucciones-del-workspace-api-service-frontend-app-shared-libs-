import express from "express";
import { createHealthStatus } from "@workspace/shared-libs";

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json(createHealthStatus());
});

app.listen(PORT, () => {
  console.log(`api-service escuchando en http://localhost:${PORT}`);
});
