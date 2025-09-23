import React from "react";
import { Link } from "react-router-dom";

export default function IDEHeader({ projectName = "MyProject" }) {
    return (
        <div className="h-14 flex items-center justify-between px-6 bg-black/20 backdrop-blur-md border-b border-gray-800">

            {/* Logo */}
            <div className="flex items-center gap-2 font-bold text-xl bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent">
                <span className="text-purple-400 animate-pulse">⬢</span>
                <Link to="/" className="hover:underline">
                    CodeVerse
                </Link>
            </div>

            {/* Project Info + Deploy */}
            <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-black/10 border border-blue-400 rounded-md text-sm font-mono">
                    {projectName}
                </span>
                <button className="px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:scale-105 transition-transform">
                    ⚡ Deploy
                </button>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-4">
                <button className="px-3 py-1 bg-green-500 rounded-md text-white font-semibold hover:scale-105 transition-transform">
                    Connect Wallet
                </button>
                <button className="px-3 py-1 bg-black/10 border border-blue-400 rounded-md text-white hover:bg-black/20 transition-colors">
                    🔗 Share
                </button>
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold">
                    0x
                </div>
            </div>
        </div>
    );
}
