import { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";

const fitAddon = new FitAddon();

const OPTIONS_TERM = {
    useStyle: true,
    screenKeys: true,
    cursorBlink: true,
    cols: 200,
    theme: {
        background: "black",
    },
};

function ab2str(buf) {
    return String.fromCharCode.apply(null, new Uint8Array(buf));
}

export const TerminalComponent = ({ socket }) => {
    const terminalRef = useRef(null);

    useEffect(() => {
        if (!terminalRef.current || !socket) return;

        let term = null;

        const initTerminal = () => {
            socket.emit("requestTerminal");

            term = new Terminal(OPTIONS_TERM);
            term.loadAddon(fitAddon);
            term.open(terminalRef.current);

            // Fit after a small delay to ensure proper sizing
            setTimeout(() => {
                fitAddon.fit();
            }, 100);

            const terminalHandler = ({ data }) => {
                if (data instanceof ArrayBuffer) {
                    term.write(ab2str(data));
                } else if (typeof data === 'string') {
                    term.write(data);
                }
            };

            socket.on("terminal", terminalHandler);

            term.onData((data) => {
                socket.emit("terminalData", { data });
            });

            socket.emit("terminalData", { data: "\n" });

            return () => {
                socket.off("terminal", terminalHandler);
                if (term) {
                    term.dispose();
                }
            };
        };

        const cleanup = initTerminal();

        return cleanup;
    }, [socket]);

    return (
        <div className="w-full h-full bg-black text-white p-2">
            <div className="flex items-center mb-2 text-xs text-gray-400">
                <span>Terminal</span>
            </div>
            <div
                ref={terminalRef}
                className="w-full h-[calc(100%-2rem)] text-left bg-black overflow-hidden"
            ></div>
        </div>
    );
};
