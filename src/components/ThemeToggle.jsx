import { useEffect, useState } from "react";

function ThemeToggle() {

    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {

        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }

    }, [darkMode]);

    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 hover:scale-105 transition"
        >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
    );
}

export default ThemeToggle;