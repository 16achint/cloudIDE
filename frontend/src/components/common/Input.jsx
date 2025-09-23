export default function Input({ label, type = "text", name, placeholder, value, onChange }) {
    return (
        <div className="flex flex-col">
            {label && <label className="text-gray-300 mb-1 font-medium">{label}</label>}
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
    );
}
