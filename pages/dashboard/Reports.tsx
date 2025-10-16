import React, { useState, useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, XAxis, YAxis } from 'recharts';
import { CAPITAL_VS_DISTRIBUTIONS_DATA, ASSET_ALLOCATION_DATA, REPORTS_DATA } from '../../constants';
import { CalendarIcon } from '@heroicons/react/24/outline';

const StatCard: React.FC<{ title: string; value: string; currency?: string }> = ({ title, value, currency }) => (
    <div className="bg-dashboard-card p-6 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold mt-2">
            {currency && <span className="text-brand-gold">{currency} </span>}
            {value}
        </p>
    </div>
);

const Reports: React.FC = () => {
    const COLORS = ['#3B82F6', '#10B981'];
    const [selectedYear, setSelectedYear] = useState('All');

    const years = useMemo(() => ['All', ...Array.from(new Set(CAPITAL_VS_DISTRIBUTIONS_DATA.map(d => d.name)))], []);

    const filteredChartData = useMemo(() => {
        if (selectedYear === 'All') {
            return CAPITAL_VS_DISTRIBUTIONS_DATA;
        }
        return CAPITAL_VS_DISTRIBUTIONS_DATA.filter(d => d.name === selectedYear);
    }, [selectedYear]);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Reports & Performance</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Fund AUM" value="75,000,000" currency="AED" />
                <StatCard title="Portfolio IRR" value="12.8%" />
                <StatCard title="Multiple on Invested Capital" value="1.6x" />
                <StatCard title="Occupancy Rate / NOI" value="92%" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
                <div className="lg:col-span-3 bg-dashboard-card p-6 rounded-lg">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                        <h2 className="text-xl font-bold mb-2 sm:mb-0">Capital Called vs. Distributions vs. NAV</h2>
                        <div className="flex space-x-2 flex-wrap">
                            {years.map(year => (
                                <button
                                    key={year}
                                    onClick={() => setSelectedYear(year)}
                                    className={`px-3 py-1 text-xs sm:text-sm rounded-md transition-colors ${
                                        selectedYear === year
                                            ? 'bg-dashboard-accent text-white'
                                            : 'bg-dashboard-bg hover:bg-gray-700'
                                    }`}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={filteredChartData}>
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip contentStyle={{ backgroundColor: '#172A46', border: '1px solid #374151' }}/>
                            <Legend />
                            <Bar dataKey="capitalCalled" stackId="a" fill="#3B82F6" name="Capital Called"/>
                            <Bar dataKey="distributions" stackId="a" fill="#F59E0B" name="Distributions" />
                            <Bar dataKey="nav" fill="#10B981" name="NAV" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="lg:col-span-2 bg-dashboard-card p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Asset Allocation</h2>
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={ASSET_ALLOCATION_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5}>
                                {ASSET_ALLOCATION_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#172A46', border: '1px solid #374151' }}/>
                             <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-dashboard-card p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Reports</h2>
                <p className="text-green-400 mb-4 bg-green-500/10 p-3 rounded-md">New Q3 2025 Report available for download.</p>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                         <thead className="border-b border-gray-700 text-gray-400">
                            <tr>
                                <th className="p-3">Report Title</th>
                                <th className="p-3">Type</th>
                                <th className="p-3">Fund/Project</th>
                                <th className="p-3 text-center">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {REPORTS_DATA.map((report, index) => (
                                <tr key={index} className="border-b border-gray-800 hover:bg-dashboard-bg">
                                    <td className="p-3 font-semibold">{report.title}</td>
                                    <td className="p-3 text-gray-400">{report.type}</td>
                                    <td className="p-3 text-gray-400">{report.fundProject}</td>
                                    <td className="p-3 text-center">
                                        <div className="flex items-center justify-center space-x-2 text-gray-400">
                                            <CalendarIcon className="w-4 h-4"/>
                                            <span>{report.date}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reports;