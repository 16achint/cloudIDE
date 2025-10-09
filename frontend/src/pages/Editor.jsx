import { useEffect, useMemo } from "react"
import Sidebar from "../components/common/sidebar"
import { Code } from "../components/ide/CodeEditor";
import { buildFileTree } from "../utils/file-manager"
import { FileTree } from "../components/common/file-tree"

// credits - https://codesandbox.io/s/monaco-tree-pec7u
export const Editor = ({ files, onSelect, selectedFile }) => {
    const rootDir = useMemo(() => {
        return buildFileTree(files)
    }, [files])

    useEffect(() => {
        if (!selectedFile && rootDir?.files?.length > 0) {
            onSelect(rootDir.files[0])
        }
    }, [selectedFile, rootDir, onSelect])

    return (
        <div className="w-full h-full">
            <FileTree
                rootDir={rootDir}
                selectedFile={selectedFile}
                onSelect={onSelect}
            />
        </div>
    )
}
