import express from "express";
const app = express();
const port = 3000;

let posts = [
  {
    id: 1,
    title: "Welcome to my blog",
    content: "This is my very first post!",
  },
  {
    id: 2,
    title: "Learning Express",
    content: "Express makes routing so much easier",
  },
];

let nextId = 3;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("home", { posts });
});

app.get("/posts/:id/edit", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  res.render("edit", { post });
});

app.post("/posts/:id/edit", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const post = posts.find((p) => p.id === id);
  post.title = title;
  post.content = content;

  res.redirect("/");
});

app.post("/posts/:id/delete", (req, res) => {
  const id = parseInt(req.params.id);

  posts = posts.filter((p) => p.id !== id);

  res.redirect("/");
});

app.use("/posts/new", (req, res) => {
  res.render("new");
});

app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  posts.push({
    id: nextId++,
    title,
    content,
  });

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
