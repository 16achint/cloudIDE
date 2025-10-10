import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { Editor } from "./Editor";
import { Code } from "../components/ide/CodeEditor";
import { Type } from "../utils/file-manager";
import { useSearchParams } from "react-router-dom";
import { Output } from "../components/ide/Output";
import { TerminalComponent as Terminal } from "../components/common/Terminal";
import axios from "axios";
import IDEHeader from "../components/common/IDEHeader";


function useSocket(replId) {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        const newSocket = io(`http://localhost:8080`, {
            path: `/repl/${replId}/socket.io/`,
        });
        console.log("Connected socket for", replId);
        setSocket(newSocket);

        return () => newSocket.disconnect();
    }, [replId]);

    return socket;
}

export const IDE = () => {
    const [podCreated, setPodCreated] = useState(false);
    const [searchParams] = useSearchParams();
    const replId = searchParams.get("replId") ?? "";

    useEffect(() => {
        // Show loading screen for at least 2 seconds for demo
        const timer = setTimeout(() => {
            if (replId) {
                axios
                    .post(`http://localhost:3002/api/projects/start`, { replId })
                    .then(() => setPodCreated(true))
                    .catch(console.error);
            } else {
                setPodCreated(true); // If no replId, just show the IDE
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [replId]);

    if (!podCreated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#16213e] flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-6"></div>
                    <p className="text-xl text-gray-300 mb-2">Booting your environment...</p>
                    <p className="text-sm text-gray-500">Setting up containers and workspace</p>
                </div>
            </div>
        );
    }

    return <CodingPagePostPodCreation />;
};

export const CodingPagePostPodCreation = () => {
    const [searchParams] = useSearchParams();
    const replId = searchParams.get("replId") ?? "";
    const [isLoaded, setIsLoaded] = useState(false);
    const socket = useSocket(replId);
    const [fileStructure, setFileStructure] = useState([]);
    const [selectedFile, setSelectedFile] = useState(undefined);
    const [showOutput, setShowOutput] = useState(false);

    // Resizable panel dimensions
    const [sidebarWidth, setSidebarWidth] = useState(300);
    const [terminalHeight, setTerminalHeight] = useState(250);
    const [isResizing, setIsResizing] = useState(null);

    const sidebarRef = useRef(null);
    const terminalRef = useRef(null);

    // Handle mouse drag for resizing
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isResizing === 'sidebar') {
                const newWidth = Math.max(200, Math.min(500, e.clientX));
                setSidebarWidth(newWidth);
            } else if (isResizing === 'terminal') {
                const rect = terminalRef.current?.getBoundingClientRect();
                if (rect) {
                    const newHeight = Math.max(150, Math.min(500, window.innerHeight - e.clientY));
                    setTerminalHeight(newHeight);
                }
            }
        };

        const handleMouseUp = () => {
            setIsResizing(null);
            document.body.style.cursor = 'default';
            document.body.style.userSelect = 'auto';
        };

        if (isResizing) {
            document.body.style.cursor = isResizing === 'sidebar' ? 'col-resize' : 'row-resize';
            document.body.style.userSelect = 'none';
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    const startSidebarResize = () => setIsResizing('sidebar');
    const startTerminalResize = () => setIsResizing('terminal');

    useEffect(() => {
        if (socket) {
            socket.on("loaded", ({ rootContent }) => {
                setIsLoaded(true);
                setFileStructure(rootContent);
            });
        }
    }, [socket]);

    const onSelect = (file) => {
        if (file.type === Type.DIRECTORY) {
            socket?.emit("fetchDir", file.path, (data) => {
                setFileStructure((prev) => {
                    const allFiles = [...prev, ...data];
                    return allFiles.filter(
                        (file, index, self) => index === self.findIndex((f) => f.path === file.path)
                    );
                });
            });
        } else {
            socket?.emit("fetchContent", { path: file.path }, (data) => {
                file.content = data;
                setSelectedFile(file);
            });
        }
    };

    if (!isLoaded) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#16213e] flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-300">Loading workspace...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen font-mono bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#16213e] text-gray-200 overflow-hidden">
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
            <IDEHeader />
            <div className="flex flex-1 h-[calc(100vh-60px)]">
                {/* File Explorer Sidebar - Resizable */}
                <aside
                    ref={sidebarRef}
                    className="bg-white/5 backdrop-blur-xl border-r border-gray-700 flex flex-col relative"
                    style={{
                        width: `${sidebarWidth}px`,
                        minWidth: '200px',
                        maxWidth: '500px',
                        flexShrink: 0
                    }}
                >
                    <div className="p-3 border-b border-gray-700">
                        <h3 className="text-sm font-semibold text-gray-300">Files</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <Editor
                            selectedFile={selectedFile}
                            onSelect={onSelect}
                            files={fileStructure}
                        />
                    </div>
                    {/* Resize handle */}
                    <div
                        className="absolute top-0 right-0 w-2 h-full cursor-col-resize bg-transparent hover:bg-blue-500/50 transition-colors z-10"
                        onMouseDown={startSidebarResize}
                    ></div>
                </aside>

                {/* Main Editor Area */}
                <div className="flex flex-col flex-1 min-w-0">
                    <div
                        className="bg-white/5 backdrop-blur-xl border-b border-gray-700 rounded-tl-xl relative flex-1"
                        style={{
                            height: `calc(100% - ${terminalHeight}px)`,
                            minHeight: '300px'
                        }}
                    >
                        <button
                            onClick={() => setShowOutput(!showOutput)}
                            className="absolute top-2 right-4 z-20 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded"
                        >
                            {showOutput ? "Hide Output" : "Show Output"}
                        </button>
                        <div className="h-full">
                            {selectedFile ? (
                                <div className="h-full flex flex-col">
                                    {/* File Tab */}
                                    <div className="h-10 bg-black/20 border-b border-gray-700 flex items-center px-4">
                                        <span className="text-sm text-gray-300">{selectedFile.name}</span>
                                    </div>
                                    {/* Code Editor */}
                                    <div className="flex-1">
                                        <Code socket={socket} selectedFile={selectedFile} />
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">
                                    <div className="text-center">
                                        <div className="text-4xl mb-4">📝</div>
                                        <p>Select a file to start editing</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Terminal & Output Area - Resizable */}
                    <div
                        ref={terminalRef}
                        className="bg-black/30 backdrop-blur-md border-t border-gray-700 overflow-y-auto flex flex-col relative"
                        style={{
                            height: `${terminalHeight}px`,
                            minHeight: '150px',
                            maxHeight: '500px',
                            flexShrink: 0
                        }}
                    >
                        {/* Resize handle */}
                        <div
                            className="absolute top-0 left-0 right-0 h-2 cursor-row-resize bg-transparent hover:bg-blue-500/50 transition-colors z-10"
                            onMouseDown={startTerminalResize}
                        ></div>
                        {showOutput && (
                            <div className="h-1/2 border-b border-gray-700">
                                <Output />
                            </div>
                        )}
                        <div className="flex-1">
                            <Terminal socket={socket} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IDE;




// import FileExplorer from "../components/ide/FileExplorer";
// import CodeEditor from "../components/ide/CodeEditor";
// import Console from "../components/ide/Console";
// import StatusBar from "../components/ide/StatusBar";
// import IDEHeader from "../components/common/IDEHeader";

// export default function IDE() {
//     return (
//         <div className="relative min-h-screen font-mono bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#16213e] text-gray-200 overflow-hidden">
//             {/* Animated background */}
//             <div
//                 className="absolute inset-0 -z-10 pointer-events-none animate-[float_20s_ease-in-out_infinite]"
//                 style={{
//                     background: `
//                         radial-gradient(circle at 20% 50%, rgba(120,119,198,0.1) 0%, transparent 50%),
//                         radial-gradient(circle at 80% 20%, rgba(255,119,198,0.1) 0%, transparent 50%),
//                         radial-gradient(circle at 40% 80%, rgba(120,219,255,0.1) 0%, transparent 50%)
//                     `,
//                 }}
//             />

//             {/* Header */}
//             <IDEHeader />

//             <div className="flex flex-1 h-[calc(100vh-60px)]">
//                 {/* Sidebar / File Explorer */}
//                 <aside className="w-64 bg-white/5 backdrop-blur-xl border-r border-gray-700 flex flex-col">
//                     <FileExplorer />
//                 </aside>

//                 {/* Editor + Console */}
//                 <div className="flex flex-col flex-1">
//                     <div className="flex-1 bg-white/5 backdrop-blur-xl border-b border-gray-700 rounded-tl-xl">
//                         <CodeEditor />
//                     </div>

//                     <div className="h-40 bg-black/30 backdrop-blur-md border-t border-gray-700 overflow-y-auto">
//                         <Console />
//                     </div>

//                     {/* Status bar */}
//                     <div className="h-8 bg-white/5 backdrop-blur-md border-t border-gray-700 px-4 flex items-center justify-between text-xs text-gray-400">
//                         <StatusBar />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

