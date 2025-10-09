import { useNavigate } from "react-router-dom";

export default function ProjectCard({ project, index }) {
    const navigate = useNavigate();

    const handleProjectClick = () => {
        const replId = project.replId || project.id || project._id;
        if (replId) {
            navigate(`/ide?replId=${replId}`);
        }
    };

    return (
        <div
            onClick={handleProjectClick}
            className="w-full h-40 group relative overflow-hidden bg-slate-800 hover:bg-slate-700 rounded-xl shadow-lg hover:shadow-xl cursor-pointer transition-all duration-300 ease-out transform hover:-translate-y-1 hover:scale-[1.02] border border-slate-600 hover:border-blue-400 box-border"
        >
            {/* Card Content */}
            <div className="p-6 h-full flex flex-col">
                {/* Header Section */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                        <h3 className="text-white font-bold text-lg mb-2 truncate group-hover:text-blue-300 transition-colors duration-200">
                            {project.replId || project.title || `Project ${index + 1}`}
                        </h3>
                        {project.description && (
                            <p className="text-gray-300 text-sm leading-relaxed line-clamp-2 mb-3 group-hover:text-gray-200 transition-colors duration-200">
                                {project.description}
                            </p>
                        )}
                    </div>

                    {/* Project Icon */}
                    <div className="ml-3 flex-shrink-0">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-200">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-600 mt-auto">
                    <div className="flex items-center space-x-2">
                        {project.language && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white border border-blue-500 group-hover:bg-blue-500 group-hover:border-blue-400 transition-all duration-200">
                                <span className="w-2 h-2 bg-blue-300 rounded-full mr-1.5 group-hover:bg-blue-200"></span>
                                {project.language}
                            </span>
                        )}
                    </div>

                    {project.createdAt && (
                        <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-200 font-medium">
                            {new Date(project.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric'
                            })}
                        </span>
                    )}
                </div>

                {/* Hover Action Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-x-2 group-hover:translate-x-0">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
