import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import Navbar from "../components/Navbar";

function CreateBlog() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");

    const [content, setContent] = useState("");

    const publishBlog = (e) => {

        e.preventDefault();

        if (!title || !content) {

            toast.error("Please fill all fields");

            return;
        }

        const newBlog = {
            id: Date.now(),
            title,
            content,
            likes: 0,
            comments: [],
        };

        const existingBlogs =
            JSON.parse(localStorage.getItem("blogs")) || [];

        const updatedBlogs = [newBlog, ...existingBlogs];

        localStorage.setItem(
            "blogs",
            JSON.stringify(updatedBlogs)
        );

        toast.success("Blog Published");

        navigate("/");
    };

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <div className="max-w-4xl mx-auto px-6 py-20">

                <h1 className="text-5xl font-extrabold mb-12 text-center">
                    Create New Blog
                </h1>

                <form
                    onSubmit={publishBlog}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-10 space-y-8"
                >

                    <div>

                        <label className="block mb-3 text-lg font-semibold">
                            Blog Title
                        </label>

                        <input
                            type="text"
                            placeholder="Enter blog title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
                        />

                    </div>

                    <div>

                        <label className="block mb-3 text-lg font-semibold">
                            Blog Content
                        </label>

                        <textarea
                            rows="10"
                            placeholder="Write your blog content..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 resize-none"
                        ></textarea>

                    </div>

                    <button
                        type="submit"
                        className="w-full bg-cyan-500 text-black font-bold py-4 rounded-2xl hover:bg-cyan-400 transition"
                    >
                        Publish Blog
                    </button>

                </form>

            </div>

        </div>

    );
}

export default CreateBlog;