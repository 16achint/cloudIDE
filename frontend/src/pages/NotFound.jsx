import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen font-mono bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0f3460] text-gray-200 overflow-x-hidden">

            {/* Background animation */}
            <div
                className="absolute inset-0 pointer-events-none -z-10 animate-[float_20s_ease-in-out_infinite]"
                style={{
                    background: `
                    radial-gradient(circle at 20% 50%, rgba(120,119,198,0.15) 0%, transparent 50%),
                    radial-gradient(circle at 80% 20%, rgba(255,119,198,0.1) 0%, transparent 50%),
                    radial-gradient(circle at 40% 80%, rgba(120,219,255,0.12) 0%, transparent 50%)
                    `,
                }}
            />

            <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
                <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-sky-400 bg-clip-text text-transparent mb-6">
                    404
                </h1>
                <p className="text-gray-400 text-xl mb-8">
                    Oops! The page you’re looking for doesn’t exist in the decentralized world.
                </p>
                <Button
                    variant="primary"
                    className="px-8 py-4 text-lg"
                    onClick={() => navigate(-1)} // goes back to previous page
                >
                    Go Back
                </Button>
            </div>
        </div>
    );
}
