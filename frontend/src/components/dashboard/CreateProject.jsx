export default function CreateProject() {
    const handleCreate = () => {
        console.log("Create new project");
    };

    return (
        <button
            onClick={handleCreate}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-white"
        >
            + New Project
        </button>
    );
}
