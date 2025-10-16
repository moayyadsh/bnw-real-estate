import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
// FIX: Replaced `SupportIcon` with `LifebuoyIcon` as `SupportIcon` is not an exported member of `@heroicons/react/24/outline`.
import { HomeIcon, BriefcaseIcon, DocumentTextIcon, ChartPieIcon, PresentationChartBarIcon, CogIcon, LifebuoyIcon } from '@heroicons/react/24/outline';

const Sidebar: React.FC = () => {
    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: HomeIcon },
        { name: 'Portfolio', path: '/dashboard/portfolio', icon: BriefcaseIcon },
        { name: 'Documents', path: '/dashboard/documents', icon: DocumentTextIcon },
        { name: 'Distributions', path: '/dashboard/distributions', icon: ChartPieIcon },
        { name: 'Reports', path: '/dashboard/reports', icon: PresentationChartBarIcon },
    ];

    const bottomItems = [
        { name: 'Settings', path: '#', icon: CogIcon },
        { name: 'Support', path: '#', icon: LifebuoyIcon },
    ];

    return (
        <aside className="w-64 bg-dashboard-nav text-gray-300 flex flex-col fixed h-full">
            <div className="p-6">
                 <h1 className="text-2xl font-serif text-white">BNW FUND</h1>
            </div>
            <nav className="flex-grow px-4">
                <ul>
                    {navItems.map(item => (
                        <li key={item.name}>
                            <NavLink to={item.path} end={item.path === '/dashboard'} className={({isActive}) => `flex items-center px-4 py-3 my-1 rounded-lg transition-colors ${isActive ? 'bg-dashboard-accent text-white' : 'hover:bg-dashboard-card'}`}>
                                <item.icon className="w-6 h-6 mr-3" />
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="px-4 pb-4">
                 <ul>
                    {bottomItems.map(item => (
                        <li key={item.name}>
                            <a href={item.path} className="flex items-center px-4 py-3 my-1 rounded-lg hover:bg-dashboard-card">
                                <item.icon className="w-6 h-6 mr-3" />
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
};

const DashboardHeader: React.FC = () => (
    <header className="bg-dashboard-bg/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center justify-between h-16 px-8 border-b border-gray-700">
            <div className="flex-1">
                <input type="search" placeholder="Search..." className="w-full max-w-xs px-4 py-2 bg-dashboard-card rounded-md focus:outline-none focus:ring-2 focus:ring-dashboard-accent" />
            </div>
            <div className="flex items-center space-x-6">
                <span className="text-sm">Welcome back, <strong>User12</strong></span>
                <button className="relative">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                    <span className="absolute -top-1 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span></span>
                </button>
                <img src="https://picsum.photos/id/237/200/200" alt="User" className="w-10 h-10 rounded-full" />
            </div>
        </div>
    </header>
);


const DashboardLayout: React.FC = () => {
    return (
        <div className="bg-dashboard-bg min-h-screen text-white font-sans">
            <Sidebar />
            <main className="ml-64">
                <DashboardHeader />
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;