import LoginForm from "../components/auth/LoginForm";
import Header from "../components/common/Header";

export default function Login() {
    return (
        <div>
            <Header />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">
                <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-lg p-8">
                    <h1 className="text-2xl font-bold text-white text-center mb-6">
                        Welcome Back 👋
                    </h1>
                    <LoginForm />
                </div>
            </div>
        </div>
    );
}

