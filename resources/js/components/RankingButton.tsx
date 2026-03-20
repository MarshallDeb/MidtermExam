"use client";

import React from "react";
import { ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react";

interface RankingButtonProps {
    sortOrder: "asc" | "desc";
    onToggle: () => void;
}

export default function RankingButton({ sortOrder, onToggle }: RankingButtonProps) {
    const isDesc = sortOrder === "desc";

    return (
        <button
            onClick={onToggle}
            className={`
                group relative w-full overflow-hidden rounded-xl p-2.5 
                font-black text-[11px] uppercase tracking-wider transition-all duration-300
                flex items-center justify-center gap-2 shadow-lg
                ${isDesc 
                    ? "bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700" 
                    : "bg-amber-500 text-white shadow-amber-200 hover:bg-amber-600"
                }
                active:scale-95
            `}
        >
            {/* Background Icon Glow Effect */}
            <div className="absolute -right-2 -bottom-2 opacity-10 group-hover:scale-125 transition-transform">
                {isDesc ? <TrendingUp size={48} /> : <TrendingDown size={48} />}
            </div>

            <div className={`transition-transform duration-500 ${!isDesc ? "rotate-180" : ""}`}>
                <ArrowUpDown className="w-3.5 h-3.5" />
            </div>

            <span className="relative z-10">
                {isDesc ? "Top Performers" : "Lowest Volume"}
            </span>
        </button>
    );
}