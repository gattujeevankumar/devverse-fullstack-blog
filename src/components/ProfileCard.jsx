function ProfileCard() {

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center hover:scale-105 transition">

            <img
                src="https://i.pravatar.cc/150?img=12"
                alt="profile"
                className="w-28 h-28 rounded-full mx-auto mb-6 border-4 border-cyan-400"
            />

            <h2 className="text-3xl font-bold mb-2">
                Jeevan Kumar
            </h2>

            <p className="text-cyan-400 mb-4">
                Full Stack Developer
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
                Passionate about React, AI tools, modern UI design,
                and futuristic web experiences.
            </p>

            <div className="flex justify-center gap-6 mb-6">

                <div>
                    <h3 className="text-2xl font-bold">
                        12K
                    </h3>

                    <p className="text-gray-400 text-sm">
                        Followers
                    </p>
                </div>

                <div>
                    <h3 className="text-2xl font-bold">
                        230
                    </h3>

                    <p className="text-gray-400 text-sm">
                        Blogs
                    </p>
                </div>

            </div>

            <div className="flex flex-wrap justify-center gap-3">

                <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm">
                    React
                </span>

                <span className="bg-pink-500/20 text-pink-400 px-4 py-2 rounded-full text-sm">
                    AI
                </span>

                <span className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm">
                    Node.js
                </span>

            </div>

        </div>
    );
}

export default ProfileCard;