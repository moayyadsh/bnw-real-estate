
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PORTFOLIO_VALUE_DATA } from '../../constants';
import { BellIcon, ArrowRightIcon } from '@heroicons/react/24/outline';


const StatCard: React.FC<{ title: string; value: string; currency?: string }> = ({ title, value, currency }) => (
    <div className="bg-dashboard-card p-6 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold mt-2">
            {currency && <span className="text-brand-gold">{currency} </span>}
            {value}
        </p>
    </div>
);

const Dashboard: React.FC = () => {

    const recentActivity = [
        { id: 1, title: 'Q3 2025 Fund report available', subtitle: 'Click to view the report' },
        { id: 2, title: 'Q2 2025 Fund report available', subtitle: 'Click to view the report' },
        { id: 3, title: 'Q1 2025 Fund report available', subtitle: 'Click to view the report' },
        { id: 4, title: 'Annual 2024 report available', subtitle: 'Click to view the report' },
    ];

    const alerts = [
        { id: 1, title: 'Capital Call - Last Call!', date: 'October 21, 2025' },
        { id: 2, title: 'Funding Request Update', date: 'Funding request for Company X has an update' },
        { id: 3, title: 'Funding Request Update', date: 'Funding request for Company Y has an update' },
        { id: 4, title: 'Capital Call - Last Call!', date: 'October 15, 2025' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Invested Capital" value="1,255,975" currency="AED" />
                <StatCard title="Distributions Received" value="822,150" currency="AED" />
                <StatCard title="Portfolio IRR / MOIC" value="12.5%" />
                <StatCard title="Active Investments" value="10" />
            </div>

            <div className="bg-dashboard-card p-6 rounded-lg mb-6">
                <h2 className="text-xl font-bold mb-4">Portfolio Value</h2>
                 <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={PORTFOLIO_VALUE_DATA} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" tickFormatter={(value) => `${value}k`}/>
                        <Tooltip contentStyle={{ backgroundColor: '#172A46', border: '1px solid #374151' }}/>
                        <Line type="monotone" dataKey="value" stroke="#C0A063" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <div className="bg-dashboard-card p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                        {recentActivity.map(item => (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-dashboard-bg rounded-md">
                                <div>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-400">{item.subtitle}</p>
                                </div>
                                <ArrowRightIcon className="w-5 h-5 text-gray-500" />
                            </div>
                        ))}
                    </div>
                 </div>
                 <div className="bg-dashboard-card p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Alerts</h2>
                    <div className="space-y-4">
                         {alerts.map(item => (
                            <div key={item.id} className="flex items-start space-x-4 p-3 bg-dashboard-bg rounded-md">
                                <div className="bg-yellow-500/20 p-2 rounded-full">
                                    <BellIcon className="w-5 h-5 text-yellow-400" />
                                </div>
                                <div>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-400">{item.date}</p>
                                </div>
                            </div>
                         ))}
                    </div>
                 </div>
            </div>
        </div>
    );
};

export default Dashboard;
