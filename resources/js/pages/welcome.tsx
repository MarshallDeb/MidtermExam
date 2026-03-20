"use client";

import React, { useMemo, useState } from "react";
import { 
    LayoutDashboard, TrendingUp, PieChart as PieIcon, 
    BarChart3, ClipboardList, Calendar, MapPin, 
    Warehouse, ArrowUpDown, RotateCcw, Filter, TrendingDown,
    Users, Map, Info
} from "lucide-react";

// Sub-components
import StatCardsComponent from "../components/StatCards";
import DataTableComponent from "../components/DataTable";
import BarChartComponent from "../components/BarChart";
import LineChartComponent from "../components/LineChart";
import PieChartComponent from "../components/PieChart";

interface Procurement {
    month: string;
    volume_kg: number | string;
    total_amount: number | string;
    area_name: string;
    warehouse: string;
    procurement_date: string;
    farmer_id: string | number;
}

export default function Welcome({ procurements = [] }: { procurements: Procurement[] }) {
    // 1. FILTER & SORT STATES
    const [filters, setFilters] = useState({
        area: "All",
        warehouse: "All",
        startDate: "",
        endDate: ""
    });
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    // 2. DYNAMIC DROPDOWN OPTIONS
    const areas = ["All", ...new Set(procurements.map(p => p.area_name))];
    const warehouses = ["All", ...new Set(procurements.map(p => p.warehouse))];

    // 3. REACTIVE FILTERING & RANKING ENGINE
    const filteredData = useMemo(() => {
        let result = [...procurements];

        if (filters.area !== "All") result = result.filter(p => p.area_name === filters.area);
        if (filters.warehouse !== "All") result = result.filter(p => p.warehouse === filters.warehouse);
        if (filters.startDate && filters.endDate) {
            result = result.filter(p => {
                const pDate = new Date(p.procurement_date);
                return pDate >= new Date(filters.startDate) && pDate <= new Date(filters.endDate);
            });
        }

        return result.sort((a, b) => {
            const volA = Number(a.volume_kg);
            const volB = Number(b.volume_kg);
            return sortOrder === "desc" ? volB - volA : volA - volB;
        });
    }, [procurements, filters, sortOrder]);

    // 4. CHART AGGREGATION & OPERATIONAL INTELLIGENCE
    const stats = useMemo(() => {
        const areaMap: Record<string, number> = {};
        const monthMap: Record<string, { month: string, volume: number, sortKey: number }> = {};
        const warehouseFarmerMap: Record<string, Set<any>> = {};
        let totalVol = 0;
        let totalAmt = 0;

        const monthOrder: Record<string, number> = {
            'January': 1, 'February': 2, 'March': 3, 'April': 4, 'May': 5, 'June': 6,
            'July': 7, 'August': 8, 'September': 9, 'October': 10, 'November': 11, 'December': 12
        };

        filteredData.forEach(p => {
            const vol = Number(p.volume_kg);
            totalVol += vol;
            totalAmt += Number(p.total_amount);
            
            // Area Mapping (Q1)
            areaMap[p.area_name] = (areaMap[p.area_name] || 0) + vol;

            // Warehouse Farmer Tracking (Q3)
            if (!warehouseFarmerMap[p.warehouse]) warehouseFarmerMap[p.warehouse] = new Set();
            warehouseFarmerMap[p.warehouse].add(p.farmer_id);

            // Month Mapping (Q2 & Q5)
            if (!monthMap[p.month]) {
                monthMap[p.month] = { 
                    month: p.month, 
                    volume: 0, 
                    sortKey: monthOrder[p.month] || 99 
                };
            }
            monthMap[p.month].volume += vol;
        });

        // Answer Q3: Warehouse handling largest number of farmers
        const warehouseStats = Object.entries(warehouseFarmerMap)
            .map(([name, farmers]) => ({ name, count: farmers.size }))
            .sort((a, b) => b.count - a.count);

        // Answer Q4: Average per farmer
        const totalUniqueFarmers = new Set(filteredData.map(p => p.farmer_id)).size;
        const avgPerFarmer = totalUniqueFarmers > 0 ? (totalVol / totalUniqueFarmers).toFixed(2) : 0;

        // Sort data for charts
        const sortedMonthlyData = Object.values(monthMap).sort((a, b) => a.sortKey - b.sortKey);
        const sortedAreaData = Object.keys(areaMap)
            .map(name => ({ name, value: areaMap[name] }))
            .sort((a, b) => sortOrder === 'desc' ? b.value - a.value : a.value - b.value);

        return {
            totalVol,
            totalAmt,
            areaData: sortedAreaData,
            monthlyData: sortedMonthlyData,
            topWarehouse: warehouseStats[0]?.name || "N/A",
            topWarehouseCount: warehouseStats[0]?.count || 0,
            avgPerFarmer,
            totalUniqueFarmers
        };
    }, [filteredData, sortOrder]);

    return (
        <div className="min-h-screen bg-[#f8fafc] p-6 lg:p-10 font-sans text-slate-900">
            <div className="max-w-7xl mx-auto space-y-8">
                
                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="border-l-4 border-emerald-600 pl-4">
                        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">NFA <span className="text-emerald-600 NOT-italic">PRO-DASH</span></h1>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Operational Intelligence Center</p>
                    </div>
                    <button 
                        onClick={() => setFilters({area: "All", warehouse: "All", startDate: "", endDate: ""})}
                        className="flex items-center gap-2 text-[10px] font-black uppercase text-emerald-700 bg-white px-5 py-2.5 rounded-2xl border border-emerald-100 hover:shadow-md transition-all active:scale-95"
                    >
                        <RotateCcw className="w-3.5 h-3.5" /> Reset View
                    </button>
                </div>

                {/* --- INTELLIGENCE INSIGHTS (Answers Q3 & Q4) --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-600 p-4 rounded-3xl text-white flex items-center justify-between shadow-lg shadow-emerald-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-xl"><Warehouse className="w-5 h-5"/></div>
                            <div>
                                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Busiest Warehouse (Q3)</p>
                                <h3 className="text-lg font-black uppercase">{stats.topWarehouse}</h3>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xl font-black">{stats.topWarehouseCount}</p>
                            <p className="text-[10px] font-bold opacity-80 uppercase">Unique Farmers</p>
                        </div>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-3xl text-white flex items-center justify-between shadow-lg shadow-slate-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-xl"><Users className="w-5 h-5"/></div>
                            <div>
                                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Farmer Productivity (Q4)</p>
                                <h3 className="text-lg font-black uppercase">{stats.avgPerFarmer} KG</h3>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xl font-black">{stats.totalUniqueFarmers}</p>
                            <p className="text-[10px] font-bold opacity-80 uppercase">Active Base</p>
                        </div>
                    </div>
                </div>

                {/* --- INTERACTIVE FILTER PANEL --- */}
                <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-5 text-slate-400"><Filter className="w-12 h-12" /></div>
                    
                    <FilterGroup label="Date Range" icon={<Calendar className="w-3 h-3"/>}>
                        <div className="flex gap-2">
                            <input type="date" className="w-full text-[11px] p-2 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500" value={filters.startDate} onChange={e => setFilters({...filters, startDate: e.target.value})} />
                            <input type="date" className="w-full text-[11px] p-2 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500" value={filters.endDate} onChange={e => setFilters({...filters, endDate: e.target.value})} />
                        </div>
                    </FilterGroup>

                    <FilterGroup label="Regional Area" icon={<MapPin className="w-3 h-3"/>}>
                        <select className="w-full text-xs p-2 bg-slate-50 border border-slate-100 rounded-xl font-bold outline-none cursor-pointer" value={filters.area} onChange={e => setFilters({...filters, area: e.target.value})}>
                            {areas.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                    </FilterGroup>

                    <FilterGroup label="Warehouse" icon={<Warehouse className="w-3 h-3"/>}>
                        <select className="w-full text-xs p-2 bg-slate-50 border border-slate-100 rounded-xl font-bold outline-none cursor-pointer" value={filters.warehouse} onChange={e => setFilters({...filters, warehouse: e.target.value})}>
                            {warehouses.map(w => <option key={w} value={w}>{w}</option>)}
                        </select>
                    </FilterGroup>

                    <FilterGroup label="Ranking Controls" icon={<ArrowUpDown className="w-3 h-3"/>}>
                        <button 
                            className={`w-full text-xs p-2.5 font-black rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95 ${
                                sortOrder === 'desc' 
                                ? "bg-emerald-600 text-white shadow-emerald-100 hover:bg-emerald-700" 
                                : "bg-amber-500 text-white shadow-amber-100 hover:bg-amber-600"
                            }`}
                            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                        >
                            <ArrowUpDown className={`w-3.5 h-3.5 transition-transform duration-500 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
                            {sortOrder === 'desc' ? "TOP PERFORMERS" : "LOWEST VOLUME"}
                        </button>
                    </FilterGroup>
                </div>

                {/* --- KPI STATS --- */}
                <StatCardsComponent totalVolume={stats.totalVol} totalAmount={stats.totalAmt} farmerCount={filteredData.length} />

                {/* --- CHARTS GRID --- */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-12">
                        <ChartWrapper title="Chronological Volume Timeline (Q2 & Q5)" icon={<TrendingUp className="w-4 h-4" />}>
                            <div className="h-[320px]"><LineChartComponent data={stats.monthlyData} /></div>
                        </ChartWrapper>
                    </div>

                    <div className="lg:col-span-7">
                        <ChartWrapper title="Area Volume Comparison (Q1 & Q6)" icon={<BarChart3 className="w-4 h-4" />}>
                            <div className="h-[320px]"><BarChartComponent data={stats.areaData} /></div>
                        </ChartWrapper>
                    </div>

                    <div className="lg:col-span-5">
                        <ChartWrapper title="Volume Distribution" icon={<PieIcon className="w-4 h-4" />}>
                            <div className="h-[320px]"><PieChartComponent data={stats.areaData} /></div>
                        </ChartWrapper>
                    </div>
                </div>

                {/* --- DATA TABLE --- */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 pl-4">
                        <ClipboardList className="w-5 h-5 text-emerald-600" />
                        <h2 className="font-black text-slate-800 uppercase tracking-widest text-xs">Granular Log Report</h2>
                    </div>
                    <DataTableComponent data={filteredData} />
                </div>
            </div>
        </div>
    );
}

// Internal Helper Components
function FilterGroup({ label, icon, children }: any) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2 tracking-widest">
                {icon} {label}
            </label>
            {children}
        </div>
    );
}

function ChartWrapper({ title, icon, children }: any) {
    return (
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col group hover:border-emerald-300 transition-all duration-300">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-slate-50 group-hover:bg-emerald-50 rounded-2xl text-slate-400 group-hover:text-emerald-600 transition-colors">
                    {icon}
                </div>
                <h3 className="font-black text-slate-800 uppercase text-xs tracking-[0.2em]">{title}</h3>
            </div>
            {children}
        </div>
    );
}