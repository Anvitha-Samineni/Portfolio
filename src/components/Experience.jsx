import React from 'react';
import { History } from 'lucide-react';
import GitamLogo from '../assets/gitam-logo.png';
import AgniravaLogo from '../assets/agnirava-logo.png';

const Experience = ({ searchQuery = "", viewMode = "list" }) => {
    const experiences = [
        {
            role: "UI/UX Designer",
            org: "GitHub Community, GITAM University",
            type: "Active",
            period: "Sept 2025 - Present",
            logo: GitamLogo,
            color: "text-[#AF52DE]",
            bg: "bg-[#AF52DE]/10",
            desc: "Collaborating on design systems and improving student portal accessibility."
        },
        {
            role: "Content Writer (Intern)",
            org: "Training & Competency Development (TCD), GITAM University",
            type: "Promoted",
            period: "May 2025 - August 2025",
            logo: GitamLogo,
            color: "text-[#007AFF]",
            bg: "bg-[#007AFF]/10",
            desc: "Promoted based on performance to lead content strategy and advanced resource design."
        },
        {
            role: "Content Writer (Volunteer)",
            org: "Training & Competency Development (TCD), GITAM University",
            type: "Contributor",
            period: "Dec 2024 - April 2025",
            logo: GitamLogo,
            color: "text-[#007AFF]",
            bg: "bg-[#007AFF]/10",
            desc: "Curated initial content and designed resources for student-learning initiatives."
        }
    ];

    const filtered = experiences.filter(exp =>
        exp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.org.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}`}>
            {filtered.map((exp, i) => (
                <div key={i} className={`group flex gap-6 p-6 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/40 hover:bg-white/70 transition-all shadow-sm ${viewMode === 'grid' ? 'flex-col items-center text-center' : 'flex-row'}`}>
                    <div className={`w-16 h-16 shrink-0 rounded-[22px] overflow-hidden flex items-center justify-center shadow-xl border-4 border-white bg-white transition-transform duration-300 group-hover:scale-110`}>
                        {exp.logo ? (
                            <img src={exp.logo} alt={exp.org} className="w-full h-full object-cover" />
                        ) : (
                            <div className={`w-full h-full rounded-[16px] ${exp.bg} flex items-center justify-center ${exp.color}`}>
                                <History className="w-7 h-7" />
                            </div>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className={`mb-1 ${viewMode === 'grid' ? 'flex flex-col items-center gap-2' : ''}`}>
                            <span className={`text-[10px] font-black uppercase tracking-widest opacity-40 mb-1 block`}>{exp.period}</span>
                            <div className="flex justify-between items-start w-full">
                                <h4 className="text-[15px] font-black text-[#1d1d1f] tracking-tight">{exp.role}</h4>
                                <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${exp.bg} ${exp.color} border border-current/10 shadow-sm`}>{exp.type}</span>
                            </div>
                        </div>
                        <div className="text-[13px] font-bold text-[#424245] leading-tight opacity-80">{exp.org}</div>
                        <p className="text-[12px] text-[#86868b] mt-3 leading-relaxed font-medium tracking-tight">{exp.desc}</p>
                    </div>
                </div>
            ))}
            {filtered.length === 0 && (
                <div className="py-20 flex flex-col items-center justify-center text-center opacity-40 font-bold text-sm w-full col-span-full">
                    <History className="w-12 h-12 mb-4 opacity-20" />
                    No results found for "{searchQuery}"
                </div>
            )}
        </div>
    );
};

export default Experience;
