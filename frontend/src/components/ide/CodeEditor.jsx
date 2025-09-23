import React, { useState } from "react";
import Editor from "@monaco-editor/react";

export default function CodeEditor() {
    const [tabs, setTabs] = useState([
        { name: "Token.sol", type: "sol", active: true, content: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract Token {\n    // Your code\n}`, },
        { name: "deploy.js", type: "js", active: false, content: "// Deployment script\n", },
        { name: ".env", type: "env", active: false, content: "PRIVATE_KEY=your_key_here\n", },
    ]);

    const selectTab = (index) => {
        setTabs(tabs.map((tab, i) => ({ ...tab, active: i === index })));
    };

    const closeTab = (index) => {
        const newTabs = tabs.filter((_, i) => i !== index);
        if (!newTabs.some((tab) => tab.active) && newTabs.length > 0) newTabs[0].active = true;
        setTabs(newTabs);
    };

    const updateContent = (newContent) => {
        setTabs(
            tabs.map((tab) => (tab.active ? { ...tab, content: newContent || "" } : tab))
        );
    };

    const activeTab = tabs.find((tab) => tab.active);

    const getLanguage = (type) => {
        switch (type) {
            case "sol":
                return "solidity";
            case "js":
                return "javascript";
            case "env":
                return "ini";
            default:
                return "plaintext";
        }
    };

    return (
        <div className="flex flex-col flex-1 h-full w-full bg-black/20 backdrop-blur-lg border border-gray-800 rounded-tr-lg rounded-br-lg overflow-hidden">

            {/* Tab Bar */}
            <div className="flex h-10 bg-black/30 border-b border-gray-700">
                {tabs.map((tab, idx) => (
                    <div
                        key={idx}
                        className={`flex items-center px-4 cursor-pointer select-none border-r border-gray-700 transition-all duration-200
              ${tab.active
                                ? "bg-gradient-to-br from-purple-700/40 to-pink-700/20 text-purple-200 border-b-2 border-purple-500"
                                : "hover:bg-purple-700/10 text-gray-300"
                            }`}
                        onClick={() => selectTab(idx)}
                    >
                        <span className="mr-2">
                            {tab.type === "sol" ? "⬢" : tab.type === "js" ? "🔧" : "🔐"}
                        </span>
                        {tab.name}
                        <span
                            className="ml-2 text-red-400 hover:text-red-600 transition-colors"
                            onClick={(e) => {
                                e.stopPropagation();
                                closeTab(idx);
                            }}
                        >
                            ×
                        </span>
                    </div>
                ))}
            </div>

            {/* Editor */}
            {activeTab ? (
                <div className="flex-1 min-h-0">
                    <Editor
                        height="100%"
                        width="100%"
                        language={getLanguage(activeTab.type)}
                        value={activeTab.content}
                        onChange={updateContent}
                        theme="vs-dark"
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            lineNumbers: "on",
                            wordWrap: "on",
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            cursorBlinking: "phase",
                            cursorStyle: "line",
                            selectionHighlight: true,
                            renderLineHighlight: "all",
                            selectionBackground: "#7c3aed33",
                            fontFamily: "JetBrains Mono, monospace",
                            padding: { top: 14, bottom: 14 },
                        }}
                    />
                </div>
            ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                    No file open.
                </div>
            )}
        </div>
    );
}
