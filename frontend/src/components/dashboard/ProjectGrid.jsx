export default function ProjectGrid() {
    const projects = [
        { id: 1, name: "Project One" },
        { id: 2, name: "Project Two" },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="p-4 bg-gray-900 rounded-xl shadow hover:bg-gray-800 cursor-pointer"
                >
                    {project.name}
                </div>
            ))}
        </div>
    );
}
