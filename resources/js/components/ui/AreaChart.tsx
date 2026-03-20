import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

// Define the interface for our data points
interface DataPoint {
    name: string; // This corresponds to 'month'
    yield: number; // This corresponds to 'volume'
}

interface AreaChartProps {
    data: DataPoint[];
}

export default function AreaChartComponent({ data }: AreaChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart
                data={data}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
                {/* Visual Grid Lines */}
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0fdf4" />
                
                {/* Axis Styling */}
                <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#065f46', fontSize: 12, fontWeight: 600 }}
                    dy={10}
                />
                <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#065f46', fontSize: 12 }} 
                />

                {/* Custom Tooltip */}
                <Tooltip 
                    contentStyle={{ 
                        borderRadius: '12px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        backgroundColor: '#fff'
                    }}
                    itemStyle={{ color: '#059669', fontWeight: 'bold' }}
                />

                {/* Gradient Definition for the emerald "glow" */}
                <defs>
                    <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                </defs>

                {/* The actual Area line */}
                <Area
                    type="monotone"
                    dataKey="yield"
                    stroke="#10b981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorYield)"
                    animationDuration={1500}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}