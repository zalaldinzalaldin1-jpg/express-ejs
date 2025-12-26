import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

let students = [];

app.get("/", (req, res) => {
  res.render("index", { students });
});

app.get("/add/:name/:age", (req, res) => {
  const { name, age } = req.params;

  if (!name || isNaN(age)) {
    return res.send("Error: tori ism va yosh kiriting");
  }

  students.push({ name, age: Number(age) });
  res.redirect("/");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
