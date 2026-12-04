import cors from "cors";
import express from "express";
import { createApiRouter } from "./routes/index.js";

const PORT = Number(process.env.PORT ?? 4000);
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") ?? [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ],
  }),
);
app.use(express.json());
app.use("/api", createApiRouter());

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
