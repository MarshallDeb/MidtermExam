"use client";

import React from 'react';
import { Leaf, DollarSign, Users } from "lucide-react";

interface StatsProps {
    totalVolume: number;
    totalAmount: number;
    farmerCount: number;
}

export default function StatCardsComponent({ totalVolume, totalAmount, farmerCount }: StatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Volume Card */}
            <Card 
                title="Total Volume" 
                value={`${totalVolume.toLocaleString()} kg`} 
                icon={<Leaf className="w-6 h-6" />} 
                color="emerald" 
            />
            {/* Amount Card */}
            <Card 
                title="Total Procurement" 
                value={`₱${totalAmount.toLocaleString()}`} 
                icon={<DollarSign className="w-6 h-6" />} 
                color="yellow" 
            />
            {/* Farmers Card */}
            <Card 
                title="Farmers Served" 
                value={farmerCount.toLocaleString()} 
                icon={<Users className="w-6 h-6" />} 
                color="blue" 
            />
        </div>
    );
}

function Card({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) {
    const themes: any = {
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
        yellow: "bg-amber-50 text-amber-600 border-amber-100",
        blue: "bg-blue-50 text-blue-600 border-blue-100"
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-stone-200 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow">
            <div className={`p-4 rounded-xl border ${themes[color]}`}>
                {icon}
            </div>
            <div>
                <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{title}</p>
                <h4 className="text-2xl font-black text-stone-800 tracking-tight">{value}</h4>
            </div>
        </div>
    );
}