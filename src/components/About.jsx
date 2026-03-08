import React from 'react';
import { Star } from 'lucide-react';

const About = ({ searchQuery = "", viewMode = "list" }) => {
    const summaryPoints = [
        "Enthusiastic CSE Core student exploring AI, Data Science, and UI/UX design.",
        "Actively learning Python, problem-solving techniques, and beginner-level programming concepts.",
        "Hands-on experience with basic Figma prototypes and small personal projects to improve design and coding skills.",
        "Passionate about gaining practical knowledge through real-world projects and continuously upgrading technical expertise."
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row items-center gap-5 p-5 bg-white/30 backdrop-blur-md rounded-[32px] border border-white/40 shadow-inner">
                <div className="w-20 h-20 shrink-0 bg-gradient-to-br from-[#FF3B30] via-[#AF52DE] to-[#5856D6] rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-2xl ring-4 ring-white/30 animate-pulse-slow">
                    AS
                </div>
                <div className="text-center md:text-left flex-1 min-w-0">
                    <h1 className="text-3xl font-extrabold tracking-tight text-[#1d1d1f]">Samineni Venkata Sai Anvitha</h1>
                    <p className="text-[#86868b] font-medium text-lg mt-0.5">CSE Core Student & UI/UX Designer</p>
                </div>
            </div>

            <div className="p-5 bg-white/50 rounded-3xl border border-white/40 shadow-sm hover:bg-white/70 transition-colors">
                <h3 className="text-[10px] font-black text-[#86868b] uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#FFCC00]" /> Profile Summary
                </h3>
                <div className="space-y-2.5">
                    {summaryPoints.map((point, i) => (
                        <div key={i} className="flex gap-2.5 items-start">
                            <div className="w-1 h-1 rounded-full bg-[#FFCC00] mt-2 shrink-0" />
                            <p className="text-[13px] leading-relaxed text-[#1d1d1f] font-medium">{point}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 flex justify-center md:justify-start">
                    <a
                        href="/Anvitha-Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-8 py-2.5 bg-white/40 hover:bg-white/60 backdrop-blur-md border border-white/40 rounded-full text-[13px] font-black text-[#1d1d1f] transition-all active:scale-[0.98] shadow-sm group"
                    >
                        View Full Resume
                    </a>
                </div>
            </div>
        </div>
    );
};

export default About;
