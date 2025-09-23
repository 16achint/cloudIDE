export default function Button({ children, className = "", ...props }) {
    return (
        <button
            {...props}
            className={`px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium transition ${className}`}
        >
            {children}
        </button>
    );
}
