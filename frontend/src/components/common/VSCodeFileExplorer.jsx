import React, { useState, useEffect } from "react";
import {
    MdExpandMore,
    MdExpandLess,
} from "react-icons/md";
import { FiFolderPlus } from "react-icons/fi";
import { AiOutlineFileAdd } from "react-icons/ai";

// API base URL
const API_URL = "http://localhost:3000/api";

function Folder({ folder, refresh }) {
    const [isOpen, setIsOpen] = useState(false);
    const [children, setChildren] = useState([]);
    const [addingType, setAddingType] = useState(null); // "file" or "folder" or null
    const [addingName, setAddingName] = useState("");

    const fetchChildren = async () => {
        try {
            const res = await fetch(`${API_URL}/files?path=${encodeURIComponent(folder.path)}`);
            const data = await res.json();
            setChildren(data.items);
        } catch (err) {
            console.error("Failed to fetch children", err);
        }
    };

    const toggleOpen = () => {
        if (!isOpen) {
            fetchChildren();
        }
        setIsOpen(!isOpen);
        setAddingType(null);
        setAddingName("");
    };

    const handleAdd = async () => {
        const name = addingName.trim();
        if (!name) {
            setAddingType(null);
            setAddingName("");
            return;
        }
        if (addingType === "folder") {
            try {
                const res = await fetch(`${API_URL}/folder`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ path: folder.path, name }),
                });
                const data = await res.json();
                if (data.success) {
                    await fetchChildren();
                    setAddingType(null);
                    setAddingName("");
                    refresh();
                } else {
                    alert("Error creating folder: " + data.error);
                }
            } catch (err) {
                alert("Error creating folder");
            }
        } else if (addingType === "file") {
            alert("File creation is not implemented on backend yet.");
            setAddingType(null);
            setAddingName("");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleAdd();
        }
        if (e.key === "Escape") {
            setAddingType(null);
            setAddingName("");
        }
    };

    return (
        <div style={{ paddingLeft: 16, userSelect: "none" }}>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    backgroundColor: isOpen ? "#333" : "transparent",
                    padding: "2px 6px",
                    borderRadius: 4,
                }}
                onClick={toggleOpen}
                data-testid={`folder-${folder.id}`}
            >
                {isOpen ? <MdExpandLess size={18} /> : <MdExpandMore size={18} />}
                <span style={{ marginLeft: 4, flexGrow: 1 }}>{folder.name}</span>

                <FiFolderPlus
                    data-testid={`add-folder-${folder.id}`}
                    size={16}
                    style={{ cursor: "pointer", marginRight: 8 }}
                    title="Add Folder"
                    onClick={(e) => {
                        e.stopPropagation();
                        setAddingType("folder");
                        setAddingName("");
                        if (!isOpen) setIsOpen(true);
                    }}
                />

                <AiOutlineFileAdd
                    data-testid={`add-file-${folder.id}`}
                    size={16}
                    style={{ cursor: "pointer" }}
                    title="Add File"
                    onClick={(e) => {
                        e.stopPropagation();
                        setAddingType("file");
                        setAddingName("");
                        if (!isOpen) setIsOpen(true);
                    }}
                />
            </div>

            {isOpen && (
                <div>
                    {addingType && (
                        <div style={{ paddingLeft: 28, marginTop: 4 }}>
                            <input
                                type="text"
                                value={addingName}
                                onChange={(e) => setAddingName(e.target.value)}
                                onKeyDown={handleKeyDown}
                                onBlur={handleAdd}
                                placeholder={addingType === "folder" ? "New folder name" : "New file name"}
                                autoFocus
                                style={{
                                    width: "80%",
                                    padding: "4px 8px",
                                    borderRadius: 4,
                                    border: "1px solid #555",
                                    backgroundColor: "#1e1e1e",
                                    color: "white",
                                }}
                            />
                        </div>
                    )}

                    {children.length === 0 && (
                        <div style={{ paddingLeft: 20, fontStyle: "italic", color: "#888" }}>
                            Empty
                        </div>
                    )}
                    {children.map((child, idx) =>
                        child.type === "folder" ? (
                            <Folder
                                key={child.name + idx}
                                folder={{ ...child, path: `${folder.path}/${child.name}`, id: `${folder.id}-${idx}` }}
                                refresh={fetchChildren}
                            />
                        ) : (
                            <div
                                key={child.name + idx}
                                style={{
                                    paddingLeft: 28,
                                    display: "flex",
                                    alignItems: "center",
                                    color: "#ccc",
                                    cursor: "default",
                                }}
                            >
                                📄 {child.name}
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}

export default function VSCodeFileExplorer() {
    const [rootItems, setRootItems] = useState([]);
    const [addingType, setAddingType] = useState(null);
    const [addingName, setAddingName] = useState("");

    const fetchRoot = async () => {
        try {
            const res = await fetch(`${API_URL}/files`);
            const data = await res.json();
            setRootItems(data.items.map((item, i) => ({ ...item, path: item.name, id: i.toString() })));
        } catch (err) {
            console.error("Failed to fetch root files/folders", err);
        }
    };

    useEffect(() => {
        fetchRoot();
    }, []);

    const handleAddAtRoot = async () => {
        const name = addingName.trim();
        if (!name) {
            setAddingType(null);
            setAddingName("");
            return;
        }
        if (addingType === "folder") {
            try {
                const res = await fetch(`${API_URL}/folder`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ path: "", name }),
                });
                const data = await res.json();
                if (data.success) {
                    fetchRoot();
                    setAddingType(null);
                    setAddingName("");
                } else {
                    alert("Error creating folder: " + data.error);
                }
            } catch (err) {
                alert("Error creating folder");
            }
        } else if (addingType === "file") {
            alert("File creation at root not implemented on backend");
            setAddingType(null);
            setAddingName("");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleAddAtRoot();
        }
        if (e.key === "Escape") {
            setAddingType(null);
            setAddingName("");
        }
    };

    return (
        <div
            style={{
                width: 320,
                backgroundColor: "#1e1e1e",
                height: "100vh",
                padding: 16,
                overflowY: "auto",
                color: "white",
                fontFamily:
                    'Consolas, "Courier New", monospace, "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
            }}
        >
            <h2 style={{ fontWeight: "bold", marginBottom: 12 }}>EXPLORER</h2>

            <div style={{ marginBottom: 12, display: "flex", gap: 8, alignItems: "center" }}>
                <button
                    onClick={() => {
                        setAddingType("folder");
                        setAddingName("");
                    }}
                    style={{
                        background: "none",
                        border: "none",
                        color: "#bbb",
                        cursor: "pointer",
                        fontSize: 14,
                    }}
                    data-testid="add-folder-root"
                    title="Add Folder at Root"
                    disabled={addingType !== null}
                >
                    ➕ New Folder
                </button>
                <button
                    onClick={() => {
                        setAddingType("file");
                        setAddingName("");
                    }}
                    style={{
                        background: "none",
                        border: "none",
                        color: "#bbb",
                        cursor: "pointer",
                        fontSize: 14,
                    }}
                    data-testid="add-file-root"
                    title="Add File at Root"
                    disabled={addingType !== null}
                >
                    ➕ New File
                </button>

                {addingType && (
                    <input
                        type="text"
                        value={addingName}
                        onChange={(e) => setAddingName(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleAddAtRoot}
                        placeholder={addingType === "folder" ? "New folder name" : "New file name"}
                        autoFocus
                        style={{
                            flexGrow: 1,
                            padding: "4px 8px",
                            borderRadius: 4,
                            border: "1px solid #555",
                            backgroundColor: "#1e1e1e",
                            color: "white",
                        }}
                    />
                )}
            </div>

            <div>
                {rootItems.length === 0 && (
                    <div style={{ fontStyle: "italic", color: "#888" }}>No files/folders</div>
                )}
                {rootItems.map((item) =>
                    item.type === "folder" ? (
                        <Folder
                            key={item.id}
                            folder={item}
                            refresh={fetchRoot}
                        />
                    ) : (
                        <div
                            key={item.id}
                            style={{
                                paddingLeft: 16,
                                color: "#ccc",
                                display: "flex",
                                alignItems: "center",
                                cursor: "default",
                            }}
                        >
                            📄 {item.name}
                        </div>
                    )
                )}
            </div>
        </div>
    );
}
