import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav className="flex justify-between items-center px-10 py-6 border-b border-slate-800 backdrop-blur-lg sticky top-0 z-50 bg-slate-950/80">

            <Link
                to="/"
                className="text-4xl font-extrabold text-cyan-400 tracking-wide"
            >
                DevVerse
            </Link>

            <div className="flex gap-6 items-center">

                <Link
                    to="/"
                    className="hover:text-cyan-400 transition font-semibold"
                >
                    Home
                </Link>

                <Link
                    to="/create"
                    className="hover:text-pink-400 transition font-semibold"
                >
                    Create
                </Link>

                <Link
                    to="/dashboard"
                    className="hover:text-yellow-400 transition font-semibold"
                >
                    Dashboard
                </Link>

                <Link
                    to="/login"
                    className="bg-cyan-500 text-black px-5 py-2 rounded-xl font-bold hover:bg-cyan-400 transition"
                >
                    Login
                </Link>

            </div>

        </nav>

    );
}

export default Navbar;