import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import Button from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Home() {
    const navigate = useNavigate()
    const handleDemo = async () => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/demo/start`, {
                replId: "live-demo"
            })
            if (response.status === 200) {
                navigate(`/ide?replId=live-demo`);
            }
        } catch (error) {
            console.error("Error creating project:", error);
        }
    }
    return (
        <div className="relative min-h-screen font-mono bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] via-70% to-[#0f3460] text-gray-200 overflow-x-hidden">
            {/* Background animation */}
            <div className="absolute inset-0 pointer-events-none -z-10 animate-[float_20s_ease-in-out_infinite]"
                style={{
                    background: `
            radial-gradient(circle at 20% 50%, rgba(120,119,198,0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255,119,198,0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(120,219,255,0.12) 0%, transparent 50%)
          `
                }}
            />

            <Header />

            {/* Hero Section */}
            <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28">
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-100 via-sky-300 to-pink-400 bg-clip-text text-transparent leading-tight">
                    Build the Future <br /> on Web3
                </h1>
                <p className="mt-4 text-xl text-gray-400">The Ultimate Web3 Development Platform</p>
                <p className="mt-4 max-w-2xl text-gray-300">
                    Write, deploy, and collaborate on smart contracts with the most powerful online IDE built for blockchain
                    developers. From Solidity to Rust, we&apos;ve got you covered.
                </p>

                <div className="flex gap-6 mt-8 flex-wrap justify-center">
                    <Link onClick={handleDemo}>
                        <Button variant="primary" className="px-6 py-3 text-lg">Live Demo</Button>
                    </Link>
                    <Link to="/dashboard">
                        <Button variant="secondary" className="px-6 py-3 text-lg">Start Building</Button>
                    </Link>
                </div>

                {/* Code Preview Demo */}
                <div className="mt-16 bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-violet-500/30 max-w-3xl w-full">
                    <h3 className="text-lg mb-4 text-slate-100">⚡ Deploy Smart Contracts in Seconds</h3>
                    <pre className="bg-black/40 p-4 rounded-lg text-sm text-left font-mono overflow-x-auto">
                        <code>
                            {`// Deploy your first smart contract
pragma solidity ^0.8.0;

contract HelloWeb3 {
    string public message = "Welcome to CodeVerse!";

    function updateMessage(string memory newMessage) public {
        message = newMessage;
    }
}

// ⬢ One-click deployment to any network`}
                        </code>
                    </pre>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-24 px-8 max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-slate-100 to-sky-300 bg-clip-text text-transparent mb-12">
                    Why Choose CodeVerse?
                </h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {[
                        { icon: "⚡", title: "Lightning Fast", desc: "Instant compilation and deployment. No setup required." },
                        { icon: "🔐", title: "Secure by Design", desc: "Built-in security analysis, vulnerability detection." },
                        { icon: "🌐", title: "Multi-Chain Support", desc: "Deploy to Ethereum, Polygon, Solana, and more." },
                        { icon: "👥", title: "Real-time Collaboration", desc: "Code together with your team in real-time." },
                        { icon: "🎨", title: "Rich Ecosystem", desc: "Access to DeFi libraries, NFT templates, and more." },
                        { icon: "📊", title: "Advanced Analytics", desc: "Monitor gas usage and optimize performance." }
                    ].map((f, i) => (
                        <div key={i} className="p-6 bg-white/5 backdrop-blur-xl rounded-xl border border-violet-500/20 hover:border-sky-400/40 transition">
                            <span className="text-3xl">{f.icon}</span>
                            <h3 className="mt-4 text-xl font-semibold text-slate-100">{f.title}</h3>
                            <p className="mt-2 text-gray-400">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center bg-gradient-to-r from-violet-500/10 to-sky-400/10">
                <h2 className="text-3xl font-bold text-slate-100">Ready to Build?</h2>
                <p className="mt-2 text-gray-400 max-w-xl mx-auto">
                    Join thousands of developers building the decentralized future. Start your Web3 journey today.
                </p>
                <Link to="/dashboard">
                    <Button variant="primary" className="mt-6 px-8 py-3 text-lg">Start Building Now</Button>
                </Link>
            </section>

            <Footer />
        </div>
    );
}

