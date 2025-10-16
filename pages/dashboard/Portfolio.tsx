
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PORTFOLIO_VALUE_DATA, PORTFOLIO_DATA } from '../../constants';
import { ArrowDownTrayIcon, FunnelIcon } from '@heroicons/react/24/outline';

const StatCard: React.FC<{ title: string; value: string; currency?: string }> = ({ title, value, currency }) => (
    <div className="bg-dashboard-card p-6 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold mt-2">
            {currency && <span className="text-brand-gold">{currency} </span>}
            {value}
        </p>
    </div>
);

const Portfolio: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Portfolio</h1>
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
            
            <div className="bg-dashboard-card p-6 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Portfolio Table</h2>
                    <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-2 px-4 py-2 bg-dashboard-bg rounded-md hover:bg-gray-700">
                            <FunnelIcon className="w-5 h-5"/>
                            <span>Filter</span>
                        </button>
                        <button className="flex items-center space-x-2 px-4 py-2 bg-dashboard-bg rounded-md hover:bg-gray-700">
                            <ArrowDownTrayIcon className="w-5 h-5"/>
                            <span>Export</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-gray-700 text-gray-400">
                            <tr>
                                <th className="p-3">Fund Name</th>
                                <th className="p-3">Investment Date</th>
                                <th className="p-3 text-right">Commitment Amount</th>
                                <th className="p-3 text-right">Capital Called</th>
                                <th className="p-3 text-right">Distributions Paid</th>
                                <th className="p-3 text-right">Current NAV</th>
                                <th className="p-3 text-right">IRR</th>
                            </tr>
                        </thead>
                        <tbody>
                            {PORTFOLIO_DATA.map((item, index) => (
                                <tr key={index} className="border-b border-gray-800 hover:bg-dashboard-bg">
                                    <td className="p-3 font-semibold">{item.fundName}</td>
                                    <td className="p-3 text-gray-400">{item.investmentDate}</td>
                                    <td className="p-3 text-right">${item.commitmentAmount.toLocaleString()}</td>
                                    <td className="p-3 text-right">${item.capitalCalled.toLocaleString()}</td>
                                    <td className="p-3 text-right">${item.distributionsPaid.toLocaleString()}</td>
                                    <td className="p-3 text-right">${item.currentNAV.toLocaleString()}</td>
                                    <td className={`p-3 text-right font-bold ${item.irr > 0 ? 'text-green-400' : 'text-red-400'}`}>{item.irr}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
