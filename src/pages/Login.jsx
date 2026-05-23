import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] =
        useState("");

    const handleLogin = () => {

        if (!email || !password) {

            toast.error("Fill all fields");

            return;
        }

        const user = {
            email,
            password,
        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        toast.success("Login Successful");

        navigate("/");

    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 w-full max-w-md">

                <h1 className="text-4xl font-bold text-white mb-8 text-center">
                    Login
                </h1>

                <div className="space-y-5">

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        className="w-full bg-slate-800 text-white px-5 py-4 rounded-2xl outline-none border border-slate-700 focus:border-cyan-400"
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        className="w-full bg-slate-800 text-white px-5 py-4 rounded-2xl outline-none border border-slate-700 focus:border-cyan-400"
                    />

                    <button
                        onClick={handleLogin}
                        className="w-full bg-cyan-500 text-black font-bold py-4 rounded-2xl hover:bg-cyan-400 transition"
                    >
                        Login
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Login;