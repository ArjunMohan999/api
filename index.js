const express = require("express");
const path = require("path");
const { connectToMongoDB } = require("./connect");

const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const app = express();
const PORT = 8005;

connectToMongoDB(process.env.MONGODB ?? "mongodb://localhost:27017/api-practice").then(() =>
  console.log("Mongodb connected")
);
app.set("view engine", "ejs");
app.set("views", path.resolve("./view"));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.use("/user", userRoute);
app.use("/", staticRoute);


app.get('/', (req, res) => {

    res.send('<h1>Welcome to the Node.js Server!</h1>');
});

app.listen(PORT, ()=>console.log("Server started at port 8005"));