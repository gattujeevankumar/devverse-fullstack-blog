const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(
    "mongodb://127.0.0.1:27017/devverse"
)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

const BlogSchema = new mongoose.Schema({
    title: String,
    content: String,
    comments: [String],
});

const Blog = mongoose.model(
    "Blog",
    BlogSchema
);

/* CREATE BLOG */
app.post("/blogs", async (req, res) => {

    const blog = new Blog(req.body);

    await blog.save();

    res.json(blog);

});

/* GET BLOGS */
app.get("/blogs", async (req, res) => {

    const blogs = await Blog.find();

    res.json(blogs);

});

/* UPDATE BLOG */
app.put("/blogs/:id", async (req, res) => {

    const blog =
        await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

    res.json(blog);

});

/* DELETE BLOG */
app.delete("/blogs/:id", async (req, res) => {

    await Blog.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message: "Blog Deleted",
    });

});

/* ADD COMMENT */
app.post("/blogs/:id/comment", async (req, res) => {

    const blog = await Blog.findById(
        req.params.id
    );

    blog.comments.push(req.body.comment);

    await blog.save();

    res.json(blog);

});

app.listen(5000, () => {
    console.log(
        "Server Running on Port 5000"
    );
});