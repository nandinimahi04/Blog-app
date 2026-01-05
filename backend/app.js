const express = require("express");
const connectMongoDB = require("./connection");
const path = require("path");


const app = express();
const PORT = 8000;


connectMongoDB("mongodb://127.0.0.1:27017/urlShortener")
  .then(() => console.log("MongoDB Connected"));


app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/",(req,res)=>{
    return res.render("homePage");
});

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
