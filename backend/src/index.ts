import "dotenv/config";
import express from "express";
import cors from "cors";
import router from "./routes/index";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

app.use(router);

app.listen(PORT, () => {
  console.log(`Server running on port: http://localhost:${PORT}`);
});
