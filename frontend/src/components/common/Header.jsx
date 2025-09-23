import { Link } from "react-router-dom";
import Button from "./Button";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-pink-500 bg-clip-text text-transparent">
                    CodeVerse
                </Link>

                {/* Nav + Auth */}
                <nav className="flex items-center gap-6">
                    <a href="#features" className="text-gray-300 hover:text-sky-400 transition">Features</a>
                    <a href="#docs" className="text-gray-300 hover:text-sky-400 transition">Docs</a>
                    <a href="#community" className="text-gray-300 hover:text-sky-400 transition">Community</a>

                    {/* Auth buttons */}
                    <div className="flex gap-3 ml-6">
                        <Link to="/login">
                            <Button variant="secondary" className="px-4 py-2 text-sm">Login In</Button>
                        </Link>
                        <Link to="/signup">
                            <Button variant="primary" className="px-4 py-2 text-sm">Sign Up</Button>
                        </Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}


// import { Link } from "react-router-dom";

// export default function Header() {
//     return (
//         <header className="fixed top-0 w-full h-20 bg-gray-900 bg-opacity-70 backdrop-blur-md border-b border-gray-700 flex items-center justify-between px-8 z-50">
//             {/* Logo */}
//             <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
//                 <span className="text-purple-500 animate-pulse">⬢</span> CodeVerse
//             </Link>

//             {/* Navigation */}
//             <nav className="hidden md:flex gap-8">
//                 <Link to="#features" className="text-gray-300 hover:text-blue-400 transition">Features</Link>
//                 <Link to="#docs" className="text-gray-300 hover:text-blue-400 transition">Docs</Link>
//                 <Link to="#pricing" className="text-gray-300 hover:text-blue-400 transition">Pricing</Link>
//                 <Link to="#community" className="text-gray-300 hover:text-blue-400 transition">Community</Link>
//             </nav>

//             {/* Buttons */}
//             <div className="flex gap-4">
//                 <Link
//                     to="/login"
//                     className="px-4 py-2 rounded-lg border border-blue-400 text-white bg-gray-800 hover:bg-gray-700 transition"
//                 >
//                     Sign In
//                 </Link>
//                 <Link
//                     to="/signup"
//                     className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
//                 >
//                     Get Started
//                 </Link>
//             </div>
//         </header>
//     );
// }
