import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import ProjectGrid from "../components/dashboard/ProjectGrid";
import CreateProject from "../components/dashboard/CreateProject";
import Button from "../components/common/Button";

export default function Dashboard() {
    return (
        <div className="relative min-h-screen font-mono bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0f3460] text-gray-200 overflow-x-hidden">
            {/* Optional animated background */}
            <div
                className="absolute inset-0 pointer-events-none -z-10 animate-[float_20s_ease-in-out_infinite]"
                style={{
                    background: `
                        radial-gradient(circle at 20% 50%, rgba(120,119,198,0.15) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255,119,198,0.1) 0%, transparent 50%),
                        radial-gradient(circle at 40% 80%, rgba(120,219,255,0.12) 0%, transparent 50%)
                    `,
                }}
            />

            {/* <Header /> */}

            <main className="flex-1 px-6 py-12 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-100 via-sky-300 to-pink-400 bg-clip-text text-transparent">
                        Your Projects
                    </h1>
                    <CreateProject>
                        <Button variant="primary" className="px-6 py-3 text-lg">
                            + New Project
                        </Button>
                    </CreateProject>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ProjectGrid />
                </div>

                {/* Optional CTA */}
                <section className="mt-16 text-center py-12 bg-gradient-to-r from-violet-500/10 to-sky-400/10 rounded-2xl border border-violet-500/20 backdrop-blur-xl">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4">
                        Ready to Build Something Amazing?
                    </h2>
                    <p className="text-gray-400 mb-6 max-w-xl mx-auto">
                        Start a new project, collaborate with your team, and deploy your Web3 applications faster than ever.
                    </p>
                    <Button variant="primary" className="px-8 py-3 text-lg">
                        Start New Project
                    </Button>
                </section>
            </main>

            <Footer />
        </div>
    );
}
