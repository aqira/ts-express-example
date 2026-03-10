import express from "express";
import logger from "./common/logger.js";
import dotenv from "dotenv";
const app = express();
dotenv.config();

const PORT = Number(process.env.PORT) | 3000;

app.get("/", (req, res) => {
  res.send("Hello API");
});

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
