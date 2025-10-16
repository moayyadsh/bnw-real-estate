
import React from 'react';
import { DOCUMENTS_DATA } from '../../constants';
import { ArrowDownTrayIcon, FunnelIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const Documents: React.FC = () => {
  return (
    <div>
        <h1 className="text-3xl font-bold mb-6">Document List</h1>
        <div className="bg-dashboard-card p-6 rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                <div className="relative w-full md:w-auto">
                    <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="search" placeholder="Search by keyword" className="pl-10 pr-4 py-2 w-full md:w-80 bg-dashboard-bg rounded-md focus:outline-none focus:ring-2 focus:ring-dashboard-accent" />
                </div>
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
                            <th className="p-3">Document Title</th>
                            <th className="p-3">Type</th>
                            <th className="p-3">Fund/Project</th>
                            <th className="p-3">Date Uploaded</th>
                            <th className="p-3 text-center">Download</th>
                        </tr>
                    </thead>
                    <tbody>
                        {DOCUMENTS_DATA.map((doc, index) => (
                            <tr key={index} className="border-b border-gray-800 hover:bg-dashboard-bg">
                                <td className="p-3 font-semibold flex items-center">
                                    {doc.title}
                                    {doc.isNew && <span className="ml-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">New</span>}
                                </td>
                                <td className="p-3 text-gray-400">{doc.type}</td>
                                <td className="p-3 text-gray-400">{doc.fundProject}</td>
                                <td className="p-3 text-gray-400">{doc.dateUploaded}</td>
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
            <div className="flex justify-center items-center mt-6 space-x-2 text-gray-400">
                <button className="px-3 py-1 rounded hover:bg-dashboard-bg">&lt; Prev</button>
                <button className="px-3 py-1 rounded bg-dashboard-accent text-white">1</button>
                <button className="px-3 py-1 rounded hover:bg-dashboard-bg">2</button>
                <button className="px-3 py-1 rounded hover:bg-dashboard-bg">3</button>
                <button className="px-3 py-1 rounded hover:bg-dashboard-bg">Next &gt;</button>
            </div>
        </div>
    </div>
  );
};

export default Documents;
