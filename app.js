const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const fs = require("fs");
const path = require("path");

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// Load JSON data
const courses = JSON.parse(fs.readFileSync("./data/courses.json"));
const instructors = JSON.parse(fs.readFileSync("./data/instructors.json"));

// ROUTES
app.get("/", (req, res) => res.render("index", { courses }));
app.get("/courses", (req, res) => res.render("courses", { courses }));
app.get("/course/:id", (req, res) => {
  const course = courses.find(c => c.id == req.params.id);
  res.render("course-details", { course });
});
app.get("/instructors", (req, res) => res.render("instructors", { instructors }));
app.get("/instructor/:id", (req, res) => {
  const instructor = instructors.find(i => i.id == req.params.id);
  res.render("instructor-details", { instructor });
});
app.get("/about", (req, res) => res.render("about"));
app.get("/contact", (req, res) => res.render("contact"));
app.post("/contact", (req, res) => {
  console.log("Message:", req.body);
  res.render("contact", { success: true });
});
app.get("/testimonials", (req, res) => res.render("testimonials"));
app.get("/faq", (req, res) => res.render("faq"));
app.get("/auth", (req, res) => res.render("auth"));
app.get("/dashboard", (req, res) => res.render("dashboard"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SmartLearn running on http://localhost:${PORT}`));