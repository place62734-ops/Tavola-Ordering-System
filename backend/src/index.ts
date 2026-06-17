import "dotenv/config";
import express from "express";
import cors from "cors";
import menuRouter from "./routes/index";
// import aiRouter from "./routes/ai";
import ordersRouter from "./routes/index";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

app.use("/menu", menuRouter);
// app.use('/ai', aiRouter)
app.use("/orders", ordersRouter);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
