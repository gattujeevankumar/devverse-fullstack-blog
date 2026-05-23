import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  FaRobot,
  FaFire,
  FaPenNib,
  FaUsers,
  FaRocket,
  FaCode,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { TypeAnimation } from "react-type-animation";

import Navbar from "./components/Navbar";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    setBlogs(storedBlogs);
  }, []);

  const deleteBlog = (id) => {
    const updatedBlogs = blogs.filter(
      (blog) => blog.id !== id
    );

    setBlogs(updatedBlogs);

    localStorage.setItem(
      "blogs",
      JSON.stringify(updatedBlogs)
    );

    toast.success("Blog Deleted");
  };

  const likeBlog = (id) => {
    const updatedBlogs = blogs.map((blog) => {
      if (blog.id === id) {
        return {
          ...blog,
          likes: (blog.likes || 0) + 1,
        };
      }

      return blog;
    });

    setBlogs(updatedBlogs);

    localStorage.setItem(
      "blogs",
      JSON.stringify(updatedBlogs)
    );
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">

      {/* Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>

      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-28 px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight"
        >

          <TypeAnimation
            sequence={[
              "Build The Future.",
              2000,
              "Write Amazing Blogs.",
              2000,
              "Explore AI Technology.",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />

        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 max-w-3xl mx-auto text-xl mb-12 leading-relaxed"
        >
          DevVerse is a futuristic blogging platform for developers
          to share ideas, explore AI, and discover trending technologies.
        </motion.p>

        {/* Search */}
        <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4 mb-10">

          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
          />

          <button className="bg-cyan-500 px-8 py-4 rounded-xl text-black font-bold hover:bg-cyan-400 transition">
            Search
          </button>

        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5">

          <Link
            to="/create"
            className="bg-pink-500 px-8 py-4 rounded-2xl text-white font-bold hover:bg-pink-400 transition"
          >
            Start Writing
          </Link>

          <Link
            to="/dashboard"
            className="bg-slate-800 border border-slate-700 px-8 py-4 rounded-2xl text-white font-bold hover:bg-slate-700 transition"
          >
            Open Dashboard
          </Link>

        </div>

      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 px-10 pb-24 relative z-10">

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-cyan-500/20"
        >

          <FaPenNib className="text-5xl text-cyan-400 mb-6" />

          <h3 className="text-3xl font-bold mb-5">
            Write Blogs
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Publish modern developer blogs with markdown support.
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-pink-500/20"
        >

          <FaRobot className="text-5xl text-pink-400 mb-6" />

          <h3 className="text-3xl font-bold mb-5">
            AI Summaries
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Generate quick AI-powered blog summaries instantly.
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl border border-yellow-500/20"
        >

          <FaFire className="text-5xl text-yellow-400 mb-6" />

          <h3 className="text-3xl font-bold mb-5">
            Trending Posts
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Explore the latest technologies and developer trends.
          </p>

        </motion.div>

      </section>

      {/* Blogs */}
      <section className="px-10 pb-24 relative z-10">

        <h2 className="text-5xl font-bold mb-14 text-center">
          Latest Blogs
        </h2>

        {filteredBlogs.length === 0 ? (

          <div className="text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="No Blogs"
              className="w-44 mx-auto mb-6 opacity-80"
            />

            <p className="text-gray-400 text-2xl mb-4">
              No blogs available yet.
            </p>

            <p className="text-gray-500 mb-8">
              Start writing your first futuristic developer blog.
            </p>

            <Link
              to="/create"
              className="bg-cyan-500 text-black px-8 py-4 rounded-2xl font-bold hover:bg-cyan-400 transition"
            >
              Create First Blog
            </Link>

          </div>

        ) : (

          <div className="grid md:grid-cols-3 gap-10">

            {filteredBlogs.map((blog) => (

              <motion.div
                whileHover={{ scale: 1.03 }}
                key={blog.id}
                className="bg-slate-900 p-8 rounded-3xl border border-white/10"
              >

                {/* Tags */}
                <div className="flex flex-wrap gap-3 mb-5">

                  <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs">
                    #React
                  </span>

                  <span className="bg-pink-500/20 text-pink-400 px-3 py-1 rounded-full text-xs">
                    #AI
                  </span>

                  <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs">
                    #JavaScript
                  </span>

                </div>

                <h3 className="text-3xl font-bold mb-3 hover:text-cyan-400 transition">
                  {blog.title}
                </h3>

                <p className="text-gray-500 text-sm mb-5">
                  By Jeevan Kumar • 5 min read
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed">
                  {blog.content.slice(0, 120)}...
                </p>

                <div className="flex flex-wrap gap-4">

                  <Link
                    to={`/blog/${blog.id}`}
                    className="bg-cyan-500 px-6 py-3 rounded-xl text-black font-bold hover:bg-cyan-400 transition"
                  >
                    Read More
                  </Link>

                  <button
                    onClick={() => deleteBlog(blog.id)}
                    className="bg-red-500 px-6 py-3 rounded-xl text-white font-bold hover:bg-red-400 transition"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => likeBlog(blog.id)}
                    className="bg-pink-500 px-6 py-3 rounded-xl text-white font-bold hover:bg-pink-400 transition"
                  >
                    ❤️ {blog.likes || 0}
                  </button>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </section>

      {/* Statistics */}
      <section className="px-10 pb-24 relative z-10">

        <h2 className="text-5xl font-bold text-center mb-16">
          DevVerse Community
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center"
          >

            <FaUsers className="text-5xl text-cyan-400 mx-auto mb-5" />

            <h3 className="text-5xl font-extrabold text-cyan-400 mb-4">
              10K+
            </h3>

            <p className="text-gray-400 text-lg">
              Developers
            </p>

          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center"
          >

            <FaPenNib className="text-5xl text-pink-400 mx-auto mb-5" />

            <h3 className="text-5xl font-extrabold text-pink-400 mb-4">
              25K+
            </h3>

            <p className="text-gray-400 text-lg">
              Blogs Published
            </p>

          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center"
          >

            <FaRocket className="text-5xl text-yellow-400 mx-auto mb-5" />

            <h3 className="text-5xl font-extrabold text-yellow-400 mb-4">
              1M+
            </h3>

            <p className="text-gray-400 text-lg">
              Monthly Reads
            </p>

          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center"
          >

            <FaCode className="text-5xl text-green-400 mx-auto mb-5" />

            <h3 className="text-5xl font-extrabold text-green-400 mb-4">
              99%
            </h3>

            <p className="text-gray-400 text-lg">
              Positive Reviews
            </p>

          </motion.div>

        </div>

      </section>

      {/* Newsletter */}
      <section className="px-10 pb-24 relative z-10">

        <div className="bg-gradient-to-r from-cyan-500/20 to-pink-500/20 border border-white/10 rounded-3xl p-12 text-center">

          <h2 className="text-5xl font-extrabold mb-6">
            Join The DevVerse Community
          </h2>

          <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-10">
            Get the latest developer blogs, AI tools, and trending
            technologies delivered directly to your inbox.
          </p>

          <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4">

            <input
              type="email"
              placeholder="Enter your email..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400"
            />

            <button
              onClick={() =>
                toast.success("Subscribed Successfully")
              }
              className="bg-cyan-500 text-black font-bold px-8 py-4 rounded-2xl hover:bg-cyan-400 transition"
            >
              Subscribe
            </button>

          </div>

        </div>

      </section>

      {/* Testimonials */}
      <section className="px-10 pb-24 relative z-10">

        <h2 className="text-5xl font-bold text-center mb-16">
          What Developers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
          >

            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="developer"
              className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-cyan-500"
            />

            <h3 className="text-2xl font-bold text-center mb-3">
              Rahul Sharma
            </h3>

            <p className="text-cyan-400 text-center mb-5">
              Frontend Developer
            </p>

            <p className="text-gray-400 text-center leading-relaxed">
              DevVerse helped me learn React and AI tools through amazing
              blogs written by developers worldwide.
            </p>

          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
          >

            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="developer"
              className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-pink-500"
            />

            <h3 className="text-2xl font-bold text-center mb-3">
              Ananya Patel
            </h3>

            <p className="text-pink-400 text-center mb-5">
              AI Engineer
            </p>

            <p className="text-gray-400 text-center leading-relaxed">
              The futuristic UI and developer-focused content make DevVerse
              one of the best blogging platforms I’ve used.
            </p>

          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
          >

            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              alt="developer"
              className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-yellow-500"
            />

            <h3 className="text-2xl font-bold text-center mb-3">
              Vikram Reddy
            </h3>

            <p className="text-yellow-400 text-center mb-5">
              Full Stack Developer
            </p>

            <p className="text-gray-400 text-center leading-relaxed">
              I love the blog creation experience and smooth animations.
              DevVerse feels modern and powerful.
            </p>

          </motion.div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-gray-500 relative z-10">

        <p className="mb-3">
          DevVerse • Built by Jeevan
        </p>

        <div className="flex justify-center gap-6 text-sm">

          <Link to="/" className="hover:text-cyan-400">
            Home
          </Link>

          <Link to="/create" className="hover:text-cyan-400">
            Create
          </Link>

          <Link to="/dashboard" className="hover:text-cyan-400">
            Dashboard
          </Link>

          <Link to="/login" className="hover:text-cyan-400">
            Login
          </Link>

        </div>

      </footer>

    </div>
  );
}

export default App;