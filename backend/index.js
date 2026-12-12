const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const app = express();
dotenv.config();

app.use(express.json());
const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: allowedOrigins.length
    ? (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error("Origin not allowed by CORS"));
        }
      }
    : true,
}));
connectDB();

const PORT = process.env.PORT || 5000;

app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is running" });
});

const userRouter = require("./routes/userRoute");
const categoryRouter = require("./routes/categoryRoute");
const productRouter = require("./routes/productRoute");
const orderRouter = require("./routes/orderRoute");
const bannerRouter = require("./routes/bannerRoute");
const notification = require('./routes/notificationRoute')

app.use("/api/order", orderRouter);
app.use("/api/banner", bannerRouter);

app.use("/api/user", userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/product", productRouter);
app.use("/api/message",notification)

app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`);
});
