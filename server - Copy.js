const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/contactdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Contact = mongoose.model("Contact", ContactSchema);

app.post("/contact", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.send({ message: "Message sent successfully" });
});

app.get("/contacts", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});