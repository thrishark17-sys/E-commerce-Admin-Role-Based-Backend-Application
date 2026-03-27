const express = require("express");
const app = express();
const env = require("dotenv");
env.config();
const PORT = process.env.PORT;
const connection = require("./config/db");
connection();
app.use(express.json());
const userrouter = require("./routes/userrouter");
const productRouter=require("./routes/productRouter")
app.use("/api", userrouter);
app.use("/api",productRouter);

app.listen(PORT, () => {
  console.log(`server running on port:${PORT}`);
});
