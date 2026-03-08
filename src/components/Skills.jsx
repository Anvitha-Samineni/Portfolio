import React from 'react';

const Skills = ({ searchQuery = "", viewMode = "grid" }) => {
    const engineeringSkills = [
        { name: "C", val: 85, color: "bg-[#007AFF]" },
        { name: "Python", val: 80, color: "bg-[#34C759]" },
        { name: "JavaScript", val: 65, color: "bg-[#FFCC00]" },
        { name: "Java", val: 75, color: "bg-[#FF9500]" },
        { name: "Data Structures in C", val: 80, color: "bg-[#5856D6]" },
        { name: "HTML / CSS", val: 90, color: "bg-[#AF52DE]" }
    ];

    const toolsAndOther = [
        { name: "Figma", val: 95, color: "bg-[#FF2D55]" },
        { name: "Content Writing", val: 90, color: "bg-[#5AC8FA]" },
        { name: "UI/UX Prototyping", val: 90, color: "bg-[#FF2D55]" },
        { name: "Excel", val: 85, color: "bg-[#1D723C]" },
        { name: "VS Code", val: 95, color: "bg-[#007ACC]" },
        { name: "Git", val: 85, color: "bg-[#F05032]" }
    ];

    const filteredEngineering = engineeringSkills.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredTools = toolsAndOther.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const isAnyMatchElement = filteredEngineering.length > 0 || filteredTools.length > 0;

    return (
        <div className="space-y-8 p-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`grid gap-10 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'}`}>
                {filteredEngineering.length > 0 && (
                    <div className="space-y-5">
                        <h3 className="text-[10px] font-black text-[#86868b] uppercase tracking-[0.2em] pl-1">Languages & Core</h3>
                        {filteredEngineering.map(s => (
                            <div key={s.name} className="group">
                                <div className="flex justify-between text-xs font-bold mb-1.5 px-1 transition-colors group-hover:text-[#007AFF]">
                                    <span>{s.name}</span>
                                    <span className="text-[#86868b]">{s.val}%</span>
                                </div>
                                <div className="h-1.5 bg-black/5 rounded-full overflow-hidden shadow-inner border border-black/5">
                                    <div className={`h-full ${s.color} rounded-full transition-all duration-1000 ease-out shadow-sm`} style={{ width: `${s.val}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {filteredTools.length > 0 && (
                    <div className="space-y-5">
                        <h3 className="text-[10px] font-black text-[#86868b] uppercase tracking-[0.2em] pl-1">Tools & Creative</h3>
                        {filteredTools.map(s => (
                            <div key={s.name} className="group">
                                <div className="flex justify-between text-xs font-bold mb-1.5 px-1 transition-colors group-hover:text-[#FF2D55]">
                                    <span>{s.name}</span>
                                    <span className="text-[#86868b]">{s.val}%</span>
                                </div>
                                <div className="h-1.5 bg-black/5 rounded-full overflow-hidden shadow-inner border border-black/5">
                                    <div className={`h-full ${s.color} rounded-full transition-all duration-1000 ease-out shadow-sm`} style={{ width: `${s.val}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {!isAnyMatchElement && (
                <div className="py-20 flex flex-col items-center justify-center text-center opacity-40 font-bold text-sm w-full">
                    <div className="w-12 h-12 mb-4 opacity-20 border-4 border-current rounded-lg flex items-center justify-center">
                        <div className="w-6 h-1 bg-current rounded-full" />
                    </div>
                    No skills found for "{searchQuery}"
                </div>
            )}
        </div>
    );
};

export default Skills;
