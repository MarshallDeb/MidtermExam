"use client";

import React, { useState, useMemo } from 'react';
import { Search, Table as TableIcon } from "lucide-react";

interface Procurement {
    area_name: string;
    month: string;
    volume_kg: number | string;
    total_amount: number | string;
}

export default function DataTableComponent({ data }: { data: Procurement[] }) {
    const [search, setSearch] = useState("");

    const filteredData = useMemo(() => {
        return data.filter(item => 
            item.area_name.toLowerCase().includes(search.toLowerCase()) ||
            item.month.toLowerCase().includes(search.toLowerCase())
        );
    }, [search, data]);

    return (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
            {/* Table Header & Search */}
            <div className="p-4 border-b border-stone-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <TableIcon className="w-5 h-5 text-emerald-600" />
                    <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-widest">Procurement Logs</h3>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input 
                        type="text"
                        placeholder="Search area or month..."
                        className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Scrollable Area */}
            <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                <table className="w-full text-left text-sm border-separate border-spacing-0">
                    <thead className="sticky top-0 z-10 bg-stone-100">
                        <tr className="text-stone-500 uppercase text-[10px] font-black tracking-tighter">
                            <th className="px-6 py-4 border-b border-stone-200">Area Name</th>
                            <th className="px-6 py-4 border-b border-stone-200">Month</th>
                            <th className="px-6 py-4 border-b border-stone-200">Volume (kg)</th>
                            <th className="px-6 py-4 border-b border-stone-200 text-right">Total Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {filteredData.map((row, i) => (
                            <tr key={i} className="hover:bg-emerald-50/50 transition-colors">
                                <td className="px-6 py-4 font-semibold text-emerald-900">{row.area_name}</td>
                                <td className="px-6 py-4 text-stone-500">{row.month}</td>
                                <td className="px-6 py-4 font-mono">{Number(row.volume_kg).toLocaleString()}</td>
                                <td className="px-6 py-4 text-right font-bold text-emerald-600">
                                    ₱{Number(row.total_amount).toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredData.length === 0 && (
                    <div className="p-10 text-center text-stone-400 text-sm italic">No records found matching "{search}"</div>
                )}
            </div>
        </div>
    );
}