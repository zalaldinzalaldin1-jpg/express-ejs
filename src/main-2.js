import express from "express";

const app = express();

app.set("view engine", "ejs");

const courses = ["JavaScript", "Node.js", "Express", "MongoDB"];

app.get("/", (req, res) => {
  res.render("index", { courses });
});

app.listen(3000, () => {
  console.log("Server 3000-portda ishlayapti");
});
