import "dotenv/config";
import express from "express";
import cors from "cors";
import router from "./routes/index";

const app = express();
const PORT = process.env.PORT || 3000;

//允許前端跨域請求 (支援本地開發和正式環境)
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // 允許沒有 origin 的請求（如 Postman 或伺服器間請求）
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.use(router);

app.listen(PORT, () => {
  console.log(`Server running on port: http://localhost:${PORT}`);
});
