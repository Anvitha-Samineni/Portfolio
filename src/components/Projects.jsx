import React from 'react';
import { Palette, Code2, ExternalLink, Github } from 'lucide-react';

const Projects = ({ searchQuery = "", viewMode = "grid" }) => {
    const projects = [
        {
            id: 2,
            title: "Bookshelf Web App",
            tag: "Web",
            tagColor: "bg-[#007AFF]/10 text-[#007AFF]",
            desc: "Built a responsive bookshelf layout to organize and display books by category using HTML, CSS, and JavaScript.",
            link: "https://github.com/Anvitha-Samineni",
            linkText: "Available on GitHub",
            linkIcon: <Github className="w-3 h-3" />,
            icon: <Code2 className="w-6 h-6" />,
            theme: "from-[#007AFF] to-[#00C6FF]"
        },
        {
            id: 3,
            title: "CAMPUS MATE",
            tag: "UX/UI",
            tagColor: "bg-[#AF52DE]/10 text-[#AF52DE]",
            desc: "A student-oriented productivity app designed to manage academic life, featuring intuitive dashboards for tracking classes, assignments, and notes.",
            link: "https://www.figma.com/design/LwVOer1TkUTIk08Ic9rToG/Figma-basics?node-id=660-3&t=FVTLsTG9BGi0JTNQ-1",
            linkText: "View Campus Mate",
            linkIcon: <ExternalLink className="w-3 h-3" />,
            icon: <Palette className="w-6 h-6" />,
            theme: "from-[#AF52DE] to-[#663399]"
        },
        {
            id: 4,
            title: "STORII",
            tag: "UX/UI",
            tagColor: "bg-[#FF9500]/10 text-[#FF9500]",
            desc: "A minimalist storytelling platform focused on a serene experience for writers and readers, featuring elegant UI and whimsical illustrations.",
            link: "https://www.figma.com/design/Atv8KG1d2fpcWCilaEr1oi/Untitled?node-id=2-2&t=Xn0RVkvdmhhj58Vr-1",
            linkText: "View Storii",
            linkIcon: <ExternalLink className="w-3 h-3" />,
            icon: <Palette className="w-6 h-6" />,
            theme: "from-[#FF9500] to-[#FFCC00]"
        }
    ];

    const filtered = projects.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-4'}`}>
            {filtered.map((project) => (
                <div key={project.id} className={`group bg-white/50 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${viewMode === 'list' ? 'flex items-center gap-6' : ''}`}>
                    <div className={`w-12 h-12 shrink-0 bg-gradient-to-br ${project.theme} rounded-2xl flex items-center justify-center text-white shadow-lg ${viewMode === 'list' ? '' : 'mb-4'}`}>
                        {project.icon}
                    </div>
                    <div className="flex-1">
                        <h3 className={`font-extrabold text-[#1d1d1f] flex items-center gap-2 text-lg ${viewMode === 'grid' ? '' : 'text-base'}`}>
                            {project.title}
                            <div className={`px-2 py-0.5 ${project.tagColor} text-[9px] rounded-full uppercase font-black`}>{project.tag}</div>
                        </h3>
                        <p className={`text-xs text-[#86868b] leading-relaxed mt-2 mb-4 ${viewMode === 'list' ? 'mb-2' : ''}`}>{project.desc}</p>
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-[#007AFF] hover:underline">
                            {project.linkText} {project.linkIcon}
                        </a>
                    </div>
                </div>
            ))}
            {filtered.length === 0 && (
                <div className="py-20 col-span-full flex flex-col items-center justify-center text-center opacity-40 font-bold text-sm w-full">
                    <Palette className="w-12 h-12 mb-4 opacity-20" />
                    No results found for "{searchQuery}"
                </div>
            )}
        </div>
    );
};

export default Projects;
