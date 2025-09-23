export default function StatusBar() {
    return (
        <div className="h-8 bg-black/20 backdrop-blur-md border-t border-gray-700 flex justify-between items-center px-4 text-xs text-gray-300 font-mono">
            <div>
                <select className="bg-black/10 border border-gray-600 rounded px-2 py-0.5 text-xs text-gray-200 hover:border-blue-400">
                    <option>Solidity</option>
                    <option>JavaScript</option>
                    <option>TypeScript</option>
                    <option>Rust</option>
                    <option>Move</option>
                </select>
            </div>

            <div className="flex mx-5 items-center gap-4">
                <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Sepolia Testnet
                </div>
                <div>Gas: 21000 • Ln 25, Col 8</div>
            </div>
        </div>
    );
}
