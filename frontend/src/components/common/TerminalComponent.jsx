// import React, { useEffect, useRef } from "react";
// import { Terminal } from "xterm";
// import { FitAddon } from "xterm-addon-fit";
// import "xterm/css/xterm.css";
// import { io } from "socket.io-client";

// const TerminalComponent = () => {
//     const terminalRef = useRef(null);
//     const xtermRef = useRef(null);
//     const socketRef = useRef(null);

//     useEffect(() => {
//         // 1. Create Terminal
//         const term = new Terminal({
//             cursorBlink: true,
//             fontFamily: "monospace",
//             fontSize: 14,
//             rows: 30,
//         });
//         const fitAddon = new FitAddon();
//         term.loadAddon(fitAddon);

//         // 2. Attach to DOM
//         term.open(terminalRef.current);
//         fitAddon.fit();
//         xtermRef.current = term;

//         // 3. Connect to backend
//         const socket = io("http://localhost:3001");
//         socketRef.current = socket;

//         // 4. Handle output from backend
//         socket.on("output", (data) => {
//             term.write(data);
//         });

//         // 5. Send user input to backend
//         term.onData((data) => {
//             socket.emit("input", data);
//         });

//         // 6. Handle terminal resize
//         const handleResize = () => {
//             fitAddon.fit();
//             const cols = term.cols;
//             const rows = term.rows;
//             socket.emit("resize", { cols, rows });
//         };
//         window.addEventListener("resize", handleResize);

//         // 7. Cleanup on unmount
//         return () => {
//             window.removeEventListener("resize", handleResize);
//             socket.disconnect();
//             term.dispose();
//         };
//     }, []);

//     return (
//         <div
//             ref={terminalRef}
//             style={{
//                 width: "100%",
//                 height: "500px",
//                 background: "#000",
//                 borderRadius: "8px",
//                 overflow: "hidden",
//             }}
//         />
//     );
// };

// export default TerminalComponent;





// src/components/Terminal.js
import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import { io } from 'socket.io-client';
import 'xterm/css/xterm.css';

export default function TerminalComponent({ sessionId }) {
    const terminalRef = useRef(null);
    const term = useRef(null);
    const fitAddon = useRef(null);
    const socketRef = useRef(null);

    useEffect(() => {
        term.current = new Terminal({
            cursorBlink: true,
            scrollback: 1000,
            fontSize: 14,
            theme: {
                background: '#1e1e1e',
                foreground: '#ffffff'
            }
        });

        fitAddon.current = new FitAddon();
        term.current.loadAddon(fitAddon.current);

        term.current.open(terminalRef.current);
        fitAddon.current.fit();

        // Connect to backend
        socketRef.current = io('http://localhost:3001/terminal', {
            query: { sessionId }
        });

        socketRef.current.on('connect', () => {
            term.current.write(`\r\n*** Connected to Cloud IDE terminal ***\r\n`);
        });

        socketRef.current.on('output', data => {
            term.current.write(data);
        });

        term.current.onData(data => {
            socketRef.current.emit('input', data);
        });

        // Resize terminal on window change
        const resizeObserver = new ResizeObserver(() => {
            fitAddon.current.fit();
            const { cols, rows } = term.current;
            socketRef.current.emit('resize', { cols, rows });
        });
        resizeObserver.observe(terminalRef.current);

        return () => {
            socketRef.current.disconnect();
            resizeObserver.disconnect();
            term.current.dispose();
        };
    }, [sessionId]);

    return <div ref={terminalRef} style={{ width: '100%', height: '100%', background: '#1e1e1e' }} />;
}
