import "dotenv/config";
import express from "express";
const app = express();
app.get("/", (_req, res) => res.send("JobBot API running"));
app.listen(3000, () => console.log("http://localhost:3000"));
