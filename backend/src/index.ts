import cors from "cors";
import express from "express";
import { env } from "./config/env";
import routes from "./routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", routes);

app.listen(env.port, () => {
  console.log(`API escuchando en http://localhost:${env.port}`);
});
