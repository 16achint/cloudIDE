import { useEffect, useState } from "react";
import axios from "axios";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/projects/get-projects`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.status === 200) {
                    const data = response.data;
                    setProjects(data || data || []);
                }
            } catch (error) {
                console.error("Error fetching projects:", error);
                setProjects([]);
            }
        };

        fetchProjects();
    }, [])

    console.log("projects", projects)

    if (projects.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[400px] w-full">
                <div className="text-center space-y-4 max-w-md mx-auto px-4">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center opacity-80">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-300 mb-2">No Projects Yet</h3>
                    <p className="text-gray-400 leading-relaxed">
                        Ready to start coding? Create your first project and bring your ideas to life!
                    </p>
                </div>
            </div>
        );
    }
    return (
        <div className="w-full px-6">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
                {projects.map((project, index) => (
                    <div key={project.id || project._id || index}>
                        <ProjectCard
                            project={project}
                            index={index}
                        />
                    </div>
                ))}
            </div>
        </div>
    );

}
