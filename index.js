const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  fs.readdir("./files", function (err, files) {
    res.render("index", { files: files });
  });
});
app.post("/create", function (req, res) {
  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.details,
    function (err) {
      res.redirect("/");
    }
  );
});
app.get("/view/:filename", function (req, res) {
  fs.readFile(
    `./files/${req.params.filename}`,
    "utf-8",
    function (err, filedata) {
      res.render("view", { filename: req.params.filename, filedata: filedata });
    }
  );
});
app.post("/delete/:filename", function (req, res) {
  const filePath = `./files/${req.params.filename}`;

  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Failed to delete file:", err);
      return res.status(500).send("Error deleting task");
    }
    res.redirect("/");
  });
});
app.get("/edit/:filename", (req, res) => {
  const filePath = `./files/${req.params.filename}`;

  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      console.error("Failed to read file:", err);
      return res.status(500).send("Error reading task");
    }

    res.render("edit", { filename: req.params.filename, filedata: data });
  });
});

app.post("/edit/:filename", (req, res) => {
  const filePath = `./files/${req.params.filename}`;

  fs.writeFile(filePath, req.body.details, (err) => {
    if (err) {
      console.error("Failed to update file:", err);
      return res.status(500).send("Error updating task");
    }
    res.redirect("/");
  });
});

app.listen(3001);
