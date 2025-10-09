
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function Console() {
    const [logs, setLogs] = useState([]);
    const [input, setInput] = useState("");
    const consoleEndRef = useRef(null);

    // Scroll to bottom whenever logs update
    useEffect(() => {
        consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    const handleCommand = async (e) => {
        if (e.key === "Enter") {
            e.preventDefault();

            const command = input.trim();
            if (!command) return;

            if (command.toLowerCase() === "clear") {
                // Clear the logs locally
                setLogs([]);
                setInput("");
                return;
            }

            // Add user input to logs
            setLogs((prev) => [...prev, { type: "prompt", message: "⬢" }, { type: "output", message: command }]);
            setInput("");

            try {
                // Send command to backend
                const response = await axios.post("http://localhost:3000/api/console", { command });
                const output = response.data.output || response.data.error;

                setLogs((prev) => [
                    ...prev,
                    { type: response.data.error ? "error" : "success", message: output },
                ]);
            } catch (err) {
                setLogs((prev) => [
                    ...prev,
                    { type: "error", message: err.response?.data?.error || err.message },
                ]);
            }
        }
    };

    return (
        <div className="flex-1 bg-black/30 backdrop-blur-lg text-gray-300 font-mono text-sm p-3 overflow-y-auto border-t border-gray-700 flex flex-col">
            <div className="flex-1">
                {logs.map((log, idx) => (
                    <div key={idx} className="flex items-start mb-1">
                        {log.type === "prompt" && <span className="text-blue-400 font-bold mr-2">{log.message}</span>}
                        {log.type === "output" && <span>{log.message}</span>}
                        {log.type === "success" && <span className="text-green-400">{log.message}</span>}
                        {log.type === "error" && <span className="text-red-400">{log.message}</span>}
                    </div>
                ))}
                <div ref={consoleEndRef} />
            </div>

            <div className="flex items-center mt-2">
                <span className="text-blue-400 font-bold mr-2">⬢</span>
                <input
                    className="flex-1 bg-black/50 backdrop-blur-md border border-gray-700 rounded px-2 py-1 focus:outline-none text-gray-100"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    placeholder="Type a command..."
                />
            </div>
        </div>
    );
}
