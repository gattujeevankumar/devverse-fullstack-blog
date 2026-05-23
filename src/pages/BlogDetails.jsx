import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);

    const [comment, setComment] = useState("");

    const [comments, setComments] = useState([]);

    useEffect(() => {

        const blogs =
            JSON.parse(localStorage.getItem("blogs")) || [];

        const foundBlog = blogs.find(
            (b) => b.id.toString() === id
        );

        setBlog(foundBlog);

        const savedComments =
            JSON.parse(
                localStorage.getItem(`comments-${id}`)
            ) || [];

        setComments(savedComments);

    }, [id]);

    const addComment = () => {

        if (!comment.trim()) {
            toast.error("Enter comment");
            return;
        }

        const updatedComments = [
            ...comments,
            comment,
        ];

        setComments(updatedComments);

        localStorage.setItem(
            `comments-${id}`,
            JSON.stringify(updatedComments)
        );

        setComment("");

        toast.success("Comment Added");

    };

    if (!blog) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                <h1 className="text-4xl font-bold">
                    Blog Not Found
                </h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-5xl font-extrabold mb-6">
                    {blog.title}
                </h1>

                <p className="text-gray-500 mb-8">
                    By Jeevan Kumar • DevVerse
                </p>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

                    <p className="text-gray-300 leading-loose text-lg">
                        {blog.content}
                    </p>

                </div>

                {/* Comments Section */}
                <div className="mt-16">

                    <h2 className="text-4xl font-bold mb-8">
                        Comments
                    </h2>

                    <div className="flex flex-col md:flex-row gap-4 mb-8">

                        <input
                            type="text"
                            placeholder="Write your comment..."
                            value={comment}
                            onChange={(e) =>
                                setComment(e.target.value)
                            }
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400"
                        />

                        <button
                            onClick={addComment}
                            className="bg-cyan-500 text-black font-bold px-8 py-4 rounded-2xl hover:bg-cyan-400 transition"
                        >
                            Add Comment
                        </button>

                    </div>

                    {comments.length === 0 ? (

                        <p className="text-gray-500">
                            No comments yet.
                        </p>

                    ) : (

                        <div className="space-y-4">

                            {comments.map((c, index) => (

                                <div
                                    key={index}
                                    className="bg-slate-900 border border-slate-800 p-5 rounded-2xl"
                                >

                                    <p className="text-gray-300">
                                        {c}
                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default BlogDetails;