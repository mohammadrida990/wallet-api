import express from "express";
import dotenv, { parse } from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import { initDB } from "./config/db.js";

dotenv.config();

const app = express();

//middleware
app.use(rateLimiter);
app.use(express.json());

app.use("/api/transactions", transactionsRoute);

//custom middleware
// app.use((req, res, next) => {
//   console.log("the method is:", req.method, "and the url is:", req.url);
//   next();
// });

const port = process.env.PORT || 5001;

app.get("/health", (req, res) => {
  res.send("its working!");
});

initDB().then(() => {
  app.listen(port, () => {
    console.log("Server is running on port", port);
  });
});
