import Editor from "@monaco-editor/react"

export const Code = ({ selectedFile, socket }) => {
    if (!selectedFile) return null

    const code = selectedFile.content || ""
    let language = selectedFile.name.split(".").pop()

    // Map file extensions to Monaco languages
    if (language === "js" || language === "jsx") language = "javascript"
    else if (language === "ts" || language === "tsx") language = "typescript"
    else if (language === "py") language = "python"
    else if (language === "html" || language === "htm") language = "html"
    else if (language === "css") language = "css"
    else if (language === "json") language = "json"
    else if (language === "md") language = "markdown"
    else language = "plaintext"

    function debounce(func, wait) {
        let timeout
        return (value) => {
            clearTimeout(timeout)
            timeout = setTimeout(() => {
                func(value)
            }, wait)
        }
    }

    const handleEditorChange = debounce((value) => {
        if (socket && selectedFile) {
            socket.emit("updateContent", {
                path: selectedFile.path,
                content: value,
            })
        }
    }, 500)

    return (
        <div className="w-full h-full">
            <Editor
                height="100%"
                width="100%"
                language={language}
                value={code}
                theme="vs-dark"
                onChange={handleEditorChange}
                options={{
                    fontSize: 14,
                    fontFamily: "'Fira Code', 'Monaco', 'Menlo', monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    wordWrap: "on",
                    lineNumbers: "on",
                    renderWhitespace: "selection",
                    tabSize: 2,
                    insertSpaces: true,
                }}
                loading={<div className="flex items-center justify-center h-full text-gray-400">Loading editor...</div>}
            />
        </div>
    )
}
