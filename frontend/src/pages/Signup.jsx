import Header from "../components/common/Header";
import SignupForm from "../components/auth/SignupForm.jsx";

export default function Signup() {
    return (
        <div>
            <Header />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">
                <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-lg p-8">
                    <h1 className="text-2xl font-bold text-white text-center mb-6">
                        Create Your Account ✨
                    </h1>
                    <SignupForm />
                </div>
            </div>
        </div>
    );
}
