import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { toast } from "react-toastify";

function EditBlog() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [title, setTitle] = useState("");

    const [content, setContent] =
        useState("");

    useEffect(() => {

        const blogs =
            JSON.parse(localStorage.getItem("blogs")) || [];

        const blog = blogs.find(
            (b) => b.id.toString() === id
        );

        if (blog) {

            setTitle(blog.title);

            setContent(blog.content);
        }

    }, [id]);

    const updateBlog = () => {

        const blogs =
            JSON.parse(localStorage.getItem("blogs")) || [];

        const updatedBlogs = blogs.map((blog) => {

            if (blog.id.toString() === id) {

                return {
                    ...blog,
                    title,
                    content,
                };
            }

            return blog;
        });

        localStorage.setItem(
            "blogs",
            JSON.stringify(updatedBlogs)
        );

        toast.success("Blog Updated");

        navigate("/dashboard");

    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 w-full max-w-2xl">

                <h1 className="text-4xl font-bold text-white mb-8 text-center">
                    Edit Blog
                </h1>

                <div className="space-y-5">

                    <input
                        type="text"
                        placeholder="Blog Title"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        className="w-full bg-slate-800 text-white px-5 py-4 rounded-2xl outline-none border border-slate-700 focus:border-cyan-400"
                    />

                    <textarea
                        rows="10"
                        placeholder="Blog Content"
                        value={content}
                        onChange={(e) =>
                            setContent(e.target.value)
                        }
                        className="w-full bg-slate-800 text-white px-5 py-4 rounded-2xl outline-none border border-slate-700 focus:border-cyan-400"
                    ></textarea>

                    <button
                        onClick={updateBlog}
                        className="w-full bg-cyan-500 text-black font-bold py-4 rounded-2xl hover:bg-cyan-400 transition"
                    >
                        Update Blog
                    </button>

                </div>

            </div>

        </div>
    );
}

export default EditBlog;