// export default function FileExplorer() {
//     const files = [
//         { name: "contracts", type: "folder" },
//         { name: "Token.sol", type: "file", indent: 1, active: true },
//         { name: "NFT.sol", type: "file", indent: 1 },
//         { name: "scripts", type: "folder" },
//         { name: "deploy.js", type: "file", indent: 1 },
//         { name: "package.json", type: "file" },
//         { name: ".env", type: "file" },
//         { name: "README.md", type: "file" },
//     ];

//     return (
//         <div className="flex flex-col h-full">
//             <div className="px-4 py-3 font-semibold border-b border-gray-700 text-gray-200 flex justify-between items-center">
//                 Project Files
//                 <button className="bg-blue-500/20 text-blue-400 rounded px-2 py-1 text-sm hover:bg-blue-500/30">
//                     +
//                 </button>
//             </div>

//             <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
//                 {files.map((file, idx) => (
//                     <div
//                         key={idx}
//                         className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer transition-all text-sm ${file.active
//                                 ? "bg-purple-700/30 border border-purple-500 text-purple-300"
//                                 : "hover:bg-purple-700/10"
//                             }`}
//                         style={{ marginLeft: `${file.indent ? file.indent * 16 : 0}px` }}
//                     >
//                         <span>{file.type === "folder" ? "📁" : "⬢"}</span>
//                         {file.name}
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }



import React from "react";

const files = [
    {
        name: "contracts", type: "folder", children: [
            { name: "Token.sol", type: "sol" },
            { name: "NFT.sol", type: "sol" }
        ]
    },
    {
        name: "scripts", type: "folder", children: [
            { name: "deploy.js", type: "js" }
        ]
    },
    { name: "package.json", type: "file" },
    { name: ".env", type: "env" },
    { name: "README.md", type: "file" }
];

export default function FileExplorer() {
    const renderFiles = (list, indent = 0) => {
        return list.map((file, idx) => (
            <div
                key={idx}
                className={`flex items-center px-3 py-1 rounded-md cursor-pointer select-none transition-all duration-200 
          ${file.type === "folder" ? "font-semibold text-blue-400 hover:bg-blue-700/20" : "text-gray-300 hover:bg-purple-700/10"}`}
                style={{ paddingLeft: `${indent * 16 + 12}px` }}
            >
                <span className="mr-2">
                    {file.type === "folder" ? "📁" : file.type === "sol" ? "⬢" : file.type === "js" ? "🔧" : file.type === "env" ? "🔐" : "📄"}
                </span>
                {file.name}
                {file.children && renderFiles(file.children, indent + 1)}
            </div>
        ));
    };

    return (
        <div className="flex flex-col flex-1 bg-black/20 backdrop-blur-lg border-r border-gray-800 overflow-y-auto rounded-l-lg">
            <div className="px-3 py-2 font-semibold text-gray-200 border-b border-gray-700 flex justify-between items-center">
                Project Files
                <button className="text-green-400 hover:text-green-300 font-bold">+</button>
            </div>
            <div className="flex flex-col mt-2 space-y-1">{renderFiles(files)}</div>
        </div>
    );
}
