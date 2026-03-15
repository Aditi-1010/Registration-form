const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/userDB")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
  res.send("Server running");
});

app.post("/register", async (req, res) => {

  console.log("Register API called");

  const user = new User(req.body);
  await user.save();

  console.log("Data saved:", user);

  res.json({
    message: "User registered successfully"
  });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});