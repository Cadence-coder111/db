const express = require("express");
const mongoose = require("mongoose");
const app = express();
require("dotenv").config();
const dbUrl = process.env.DBURL;
const port = process.env.PORT;

app.use(express.json());

app.post('/register',(req,res)=>{
  res.send(req.body)
  console.log(req.body);
  
})

app.get("/", (req, res) => {
  res.send("wokes fine");
});


mongoose
  .connect(dbUrl)
  .then(() => console.log("db connected"))
  .catch((err) => console.log("failed", err));

app.listen(port,() => {
  console.log(`server is running on ${port}`);
});
