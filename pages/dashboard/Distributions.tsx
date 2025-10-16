
import React from 'react';
import { CAPITAL_CALLS_DATA, DISTRIBUTIONS_DATA } from '../../constants';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';

const StatCard: React.FC<{ title: string; value: string; currency?: string }> = ({ title, value, currency }) => (
    <div className="bg-dashboard-card p-6 rounded-lg">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold mt-2">
            {currency && <span className="text-brand-gold">{currency} </span>}
            {value}
        </p>
    </div>
);

const Distributions: React.FC = () => {

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'Paid': return 'bg-green-500/20 text-green-400';
            case 'Pending': return 'bg-yellow-500/20 text-yellow-400';
            case 'Late Payment': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Capital Calls & Distributions</h1>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Committed Capital" value="1,000,000" currency="AED" />
                <StatCard title="Capital Called to Date" value="750,000" currency="AED" />
                <StatCard title="Total Distributions Rec" value="250,000" currency="AED" />
                <StatCard title="Net Invested Capital" value="500,000" currency="AED" />
            </div>

            <div className="bg-dashboard-card p-6 rounded-lg mb-6">
                <h2 className="text-xl font-bold mb-4">Capital Calls</h2>
                <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-md mb-4">
                    <p className="font-bold text-yellow-300">Due: 50,000 on Nov 15, 2025 (Dubai Residential Tower)</p>
                </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                         <thead className="border-b border-gray-700 text-gray-400">
                            <tr>
                                <th className="p-3">Date</th>
                                <th className="p-3">Fund/Project</th>
                                <th className="p-3 text-right">Amount Called</th>
                                <th className="p-3">Due Date</th>
                                <th className="p-3 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CAPITAL_CALLS_DATA.map((call, index) => (
                                <tr key={index} className="border-b border-gray-800 hover:bg-dashboard-bg">
                                    <td className="p-3">{call.date}</td>
                                    <td className="p-3 font-semibold">{call.fundProject}</td>
                                    <td className="p-3 text-right">${call.amountCalled.toLocaleString()}</td>
                                    <td className="p-3">{call.dueDate}</td>
                                    <td className="p-3 text-center">
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusClass(call.status)}`}>
                                            {call.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 </div>
            </div>

             <div className="bg-dashboard-card p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Distributions</h2>
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-md mb-4">
                    <p className="font-bold text-green-300">Paid: 25,000 on Oct 10, 2025 (Distribution - Q3-2025)</p>
                </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                         <thead className="border-b border-gray-700 text-gray-400">
                            <tr>
                                <th className="p-3">Date</th>
                                <th className="p-3">Fund/Project</th>
                                <th className="p-3 text-right">Amount Paid</th>
                                <th className="p-3">Payment Method</th>
                                <th className="p-3 text-center">Statement</th>
                            </tr>
                        </thead>
                        <tbody>
                            {DISTRIBUTIONS_DATA.map((dist, index) => (
                                <tr key={index} className="border-b border-gray-800 hover:bg-dashboard-bg">
                                    <td className="p-3">{dist.date}</td>
                                    <td className="p-3 font-semibold">{dist.fundProject}</td>
                                    <td className="p-3 text-right">${dist.amountPaid.toLocaleString()}</td>
                                    <td className="p-3">{dist.paymentMethod}</td>
                                    <td className="p-3 text-center">
                                        <button className="flex items-center justify-center space-x-2 px-3 py-1.5 bg-dashboard-accent text-white rounded-md hover:bg-blue-600 w-full md:w-auto mx-auto">
                                            <ArrowDownTrayIcon className="w-4 h-4" />
                                            <span>Download</span>
                                        </button>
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

export default Distributions;
