

import FileExplorer from "../components/ide/FileExplorer";
import CodeEditor from "../components/ide/CodeEditor";
import Console from "../components/ide/Console";
import StatusBar from "../components/ide/StatusBar";
import IDEHeader from "../components/common/IDEHeader";

export default function IDE() {
    return (
        <div className="relative min-h-screen font-mono bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#16213e] text-gray-200 overflow-hidden">
            {/* Animated background */}
            <div
                className="absolute inset-0 -z-10 pointer-events-none animate-[float_20s_ease-in-out_infinite]"
                style={{
                    background: `
                        radial-gradient(circle at 20% 50%, rgba(120,119,198,0.1) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255,119,198,0.1) 0%, transparent 50%),
                        radial-gradient(circle at 40% 80%, rgba(120,219,255,0.1) 0%, transparent 50%)
                    `,
                }}
            />

            {/* Header */}
            <IDEHeader />

            <div className="flex flex-1 h-[calc(100vh-60px)]">
                {/* Sidebar / File Explorer */}
                <aside className="w-64 bg-white/5 backdrop-blur-xl border-r border-gray-700 flex flex-col">
                    <FileExplorer />
                </aside>

                {/* Editor + Console */}
                <div className="flex flex-col flex-1">
                    <div className="flex-1 bg-white/5 backdrop-blur-xl border-b border-gray-700 rounded-tl-xl">
                        <CodeEditor />
                    </div>

                    <div className="h-40 bg-black/30 backdrop-blur-md border-t border-gray-700 overflow-y-auto">
                        <Console />
                    </div>

                    {/* Status bar */}
                    <div className="h-8 bg-white/5 backdrop-blur-md border-t border-gray-700 px-4 flex items-center justify-between text-xs text-gray-400">
                        <StatusBar />
                    </div>
                </div>
            </div>
        </div>
    );
}



// import React from "react";
// import FileExplorer from "../components/ide/FileExplorer";
// import Console from "../components/ide/Console";
// import StatusBar from "../components/ide/StatusBar";
// import { Editor } from "@monaco-editor/react";

// export default function IDE() {
//     return (
//         <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#16213e] text-gray-200">

//             {/* IDE Header */}
//             <div className="flex items-center justify-between h-16 px-6 bg-black/30 backdrop-blur-lg border-b border-gray-800">
//                 <div className="flex items-center gap-3">
//                     <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500">
//                         ⬢ CodeVerse
//                     </span>
//                     <span className="px-3 py-1 bg-gray-900/50 rounded-lg border border-purple-600 font-medium">
//                         DeFi-Smart-Contract
//                     </span>
//                 </div>

//                 <div className="flex items-center gap-4">
//                     <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition">
//                         ⚡ Deploy
//                     </button>
//                     <button className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-medium transition">
//                         Connect Wallet
//                     </button>
//                     <button className="px-4 py-2 bg-gray-800/50 hover:bg-gray-800/70 rounded-lg font-medium transition">
//                         🔗 Share
//                     </button>
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500 flex items-center justify-center font-bold text-white">
//                         0x
//                     </div>
//                 </div>
//             </div>

//             {/* Main IDE Area */}
//             <div className="flex flex-1 overflow-hidden">

//                 {/* Sidebar / File Explorer */}
//                 <aside className="w-64 bg-black/20 backdrop-blur-lg border-r border-gray-800 flex flex-col">
//                     <FileExplorer />
//                 </aside>

//                 {/* Code Editor + Console */}
//                 <div className="flex flex-col flex-1">
//                     <div className="flex-1 overflow-hidden">
//                         <Editor
//                             height="100%"
//                             defaultLanguage="javascript"
//                             defaultValue={`// Start coding here...\n`}
//                             theme="vs-dark"
//                         />
//                     </div>
//                     <Console />
//                     <StatusBar />
//                 </div>

//             </div>
//         </div>
//     );
// }
