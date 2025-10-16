
import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { FUND_DATA } from '../../constants';

const StatCard: React.FC<{ value: string; label: string; change?: string; changeUp?: boolean }> = ({ value, label, change, changeUp }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg text-center">
    <p className="text-4xl font-serif font-bold text-brand-dark">{value}</p>
    <p className="text-gray-600 mt-2">{label}</p>
    {change && <p className={`mt-1 font-bold ${changeUp ? 'text-green-500' : 'text-red-500'}`}>{change}</p>}
  </div>
);


const HomePage: React.FC = () => {
  const marketOutlookData = [
    { name: '2024', size: 36.32 }, { name: '2025', size: 38 },
    { name: '2026', size: 41 }, { name: '2027', size: 44 },
    { name: '2028', size: 47 }, { name: '2029', size: 50 },
    { name: '2030', size: 52.32 },
  ];

  const transactionValueData = [
      { name: '2020', value: 300 }, { name: '2021', value: 450 },
      { name: '2022', value: 600 }, { name: '2023', value: 700 },
      { name: '2024', value: 761 },
  ];

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Open for Investment':
        return 'bg-green-500/20 text-green-300 border-green-400';
      case 'In Development':
        return 'bg-blue-500/20 text-blue-300 border-blue-400';
      case 'Fully Subscribed':
        return 'bg-gray-500/20 text-gray-300 border-gray-400';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-400';
    }
  };
    
  return (
    <div className="bg-brand-bg font-sans">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[70vh] text-white flex items-center justify-center" 
        style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=1074')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white uppercase tracking-wider">
            BNW Real Estate
          </h1>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-brand-gold uppercase tracking-wider mt-2">
            Development Fund
          </h2>
          <p className="mt-6 text-xl md:text-2xl max-w-4xl mx-auto">
            Strategic UAE Real Estate Investments with Transparent Returns
          </p>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center text-brand-dark mb-12">
            Executive Summary
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Fund Purpose</h3>
              <p className="text-gray-700 leading-relaxed">
                A $300M+ investment vehicle focused on strategic real estate development across the UAE, delivering premium returns through a diversified portfolio of land acquisition, new project development, and last-mile completions in prime locations.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Investment Options</h3>
              <div className="grid grid-cols-2 gap-6">
                  <div>
                      <h4 className="font-bold text-lg text-brand-dark">CLASS A</h4>
                      <ul className="list-disc list-inside text-gray-700 mt-2">
                          <li>36-month lock-in period</li>
                          <li>Up to 18% IRR annually</li>
                          <li>Capital appreciation focus</li>
                      </ul>
                  </div>
                  <div>
                      <h4 className="font-bold text-lg text-brand-dark">CLASS B</h4>
                      <ul className="list-disc list-inside text-gray-700 mt-2">
                          <li>Flexible lock-in</li>
                          <li>5% annual yield</li>
                          <li>60% profit share</li>
                      </ul>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Growth Indicators */}
      <section className="py-20 bg-brand-bg">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center text-brand-dark mb-12">
            Why UAE Real Estate, Why Now?
          </h2>
          <h3 className="text-2xl font-serif font-bold text-center text-brand-gold mb-8">
            Market Growth Indicators
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard value="$45.6B" label="FDI in 2024" change="↑ 48%" changeUp />
            <StatCard value="30.8M" label="Hotel Guests" change="↑ 10%" changeUp />
            <StatCard value="11.3M" label="Population" change="↑ 11%" changeUp />
            <StatCard value="B761B" label="Real Estate Transactions" change="↑ 20%" changeUp />
          </div>
          
           <div className="grid md:grid-cols-2 gap-12 mt-20 items-center">
            <div>
                 <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Market Outlook</h3>
                 <p className="text-gray-600 mb-6">UAE Real Estate Market Size (Billion USD)</p>
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={marketOutlookData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="size" fill="#C0A063" />
                    </BarChart>
                 </ResponsiveContainer>
                 <div className="flex justify-between mt-4">
                    <p><strong>36.32B USD</strong><br/>Market Size 2024</p>
                    <p className="text-right"><strong>52.32B USD</strong><br/>Projected by 2030</p>
                 </div>
            </div>
            <div>
                 <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Dubai Real Estate Performance</h3>
                 <p className="text-gray-600 mb-6">Real Estate Transaction Value (Billion AED)</p>
                 <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={transactionValueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis domain={[250, 800]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="#C0A063" strokeWidth={3} />
                    </LineChart>
                 </ResponsiveContainer>
            </div>
           </div>
        </div>
      </section>
      
      {/* Investment Opportunities Section */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center text-white mb-4">
            Investment Opportunities
          </h2>
          <p className="text-center text-lg text-gray-400 max-w-3xl mx-auto mb-12">
            Explore our curated funds, each designed to capitalize on unique growth sectors within the UAE's dynamic real estate market.
          </p>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {FUND_DATA.map((fund) => (
              <div key={fund.name} className="bg-dashboard-card/80 border border-gray-700 rounded-lg shadow-xl overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                <div className="relative h-56">
                  <img src={fund.image} alt={fund.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full border ${getStatusClass(fund.status)}`}>
                    {fund.status}
                  </span>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-2xl font-serif font-bold text-brand-gold mb-3">{fund.name}</h3>
                  <p className="text-gray-300 leading-relaxed text-sm mb-4 flex-grow">{fund.strategy}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center bg-brand-dark/50 p-3 rounded-md">
                          <p className="text-sm text-gray-400">Target IRR</p>
                          <p className="text-xl font-bold text-white">{fund.targetIRR}</p>
                      </div>
                       <div className="text-center bg-brand-dark/50 p-3 rounded-md">
                          <p className="text-sm text-gray-400">Min. Investment</p>
                          <p className="text-xl font-bold text-white">{fund.minInvestment}</p>
                      </div>
                  </div>

                  <div className="space-y-2">
                    {fund.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-400">
                         <svg className="w-4 h-4 mr-2 text-brand-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* About BNW */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <h2 className="text-4xl font-serif font-bold text-center text-brand-dark mb-12">About BNW Developments</h2>
            <div className="text-center mb-12">
                <h3 className="text-2xl font-serif font-bold text-brand-gold mb-4">Track Record</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div>
                        <p className="text-5xl font-bold text-brand-dark">22B</p>
                        <p className="text-gray-500">AED in Assets Under Development</p>
                    </div>
                    <div>
                        <p className="text-5xl font-bold text-brand-dark">7+</p>
                        <p className="text-gray-500">Global Offices</p>
                    </div>
                     <div>
                        <p className="text-5xl font-bold text-brand-dark">400+</p>
                        <p className="text-gray-500">Real Estate Professionals</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
      
      <Footer />
    </div>
  );
};

export default HomePage;
