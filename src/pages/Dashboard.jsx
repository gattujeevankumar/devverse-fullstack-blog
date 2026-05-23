import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

function Dashboard() {

    const [blogs, setBlogs] = useState([]);

    useEffect(() => {

        const storedBlogs =
            JSON.parse(localStorage.getItem("blogs")) || [];

        setBlogs(storedBlogs);

    }, []);

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <div className="px-10 py-20">

                <h1 className="text-5xl font-extrabold mb-14 text-center">
                    Dashboard
                </h1>

                {blogs.length === 0 ? (

                    <p className="text-center text-gray-400 text-xl">
                        No blogs available.
                    </p>

                ) : (

                    <div className="grid md:grid-cols-3 gap-10">

                        {blogs.map((blog) => (

                            <div
                                key={blog.id}
                                className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
                            >

                                <h2 className="text-3xl font-bold mb-4">
                                    {blog.title}
                                </h2>

                                <p className="text-gray-400 mb-6">
                                    {blog.content.slice(0, 100)}...
                                </p>

                                <div className="flex gap-4 flex-wrap">

                                    <Link
                                        to={`/blog/${blog.id}`}
                                        className="bg-cyan-500 text-black px-5 py-3 rounded-xl font-bold hover:bg-cyan-400 transition"
                                    >
                                        View
                                    </Link>

                                    <Link
                                        to={`/edit/${blog.id}`}
                                        className="bg-yellow-500 text-black px-5 py-3 rounded-xl font-bold hover:bg-yellow-400 transition"
                                    >
                                        Edit
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );
}

export default Dashboard;