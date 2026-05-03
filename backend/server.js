const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDatabase = require("./config/database");
const errorMiddleware = require("./middlewares/errors");

dotenv.config({ path: "config/config.env" });
connectDatabase();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.set("view engine", "pug");
app.set("views", "./views"); // ✅ FIXED: was "./backend/views"

// Routes
app.use("/api/v1/users",  require("./routes/auth"));
// server.js
app.use("/api/v1/eats", require("./routes/restaurant"));
app.use("/api/v1/eats",        require("./routes/foodItem"));app.use("/api/v1/cart",   require("./routes/cart"));
app.use("/api/v1/orders", require("./routes/order"));
app.use("/api/v1/ai",     require("./routes/ai"));

app.use(errorMiddleware);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));