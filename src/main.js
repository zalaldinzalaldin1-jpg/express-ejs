import express from "express";

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.get("/", (req, res) => {
  const score = 100;
  res.render("index", { score });
});

app.listen(PORT, () => {
  console.log(`Server runnin on port: ${PORT}`);
});
