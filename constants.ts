
import { PortfolioItem, DocumentItem, CapitalCall, Distribution, Report, Fund } from './types';

export const PUBLIC_NAV_LINKS = [
  { name: 'Home', path: '#/' },
  { name: 'Strategy', path: '#/strategy' },
  { name: 'Team', path: '#/team' },
  { name: 'Reports', path: '#/reports' },
];

export const FUND_DATA: Fund[] = [
  {
    name: 'Dubai Residential Tower Fund',
    image: 'https://picsum.photos/seed/dubai/800/600',
    status: 'Open for Investment',
    strategy: 'Acquisition and development of a luxury residential skyscraper in a prime Dubai location, targeting high-net-worth individuals and international investors.',
    targetIRR: '18-22%',
    minInvestment: 'AED 500,000',
    highlights: ['Prime Marina Location', 'Luxury Amenities', 'Strong Off-Plan Demand']
  },
  {
    name: 'Abu Dhabi Mixed-Use Development',
    image: 'https://picsum.photos/seed/abudhabi/800/600',
    status: 'In Development',
    strategy: 'A large-scale project combining commercial, retail, and residential spaces to create a vibrant community hub in Abu Dhabi\'s expanding economic zone.',
    targetIRR: '15-20%',
    minInvestment: 'AED 750,000',
    highlights: ['Government-Backed Zone', 'Diversified Revenue Streams', 'Long-Term Leases']
  },
  {
    name: 'GCC Logistics & Warehousing Fund',
    image: 'https://picsum.photos/seed/logistics/800/600',
    status: 'Fully Subscribed',
    strategy: 'Focuses on acquiring and developing modern logistics facilities across the GCC to capitalize on the booming e-commerce and trade sectors.',
    targetIRR: '12-16%',
    minInvestment: 'AED 1,000,000',
    highlights: ['High-Demand Sector', 'Strategic Port Proximity', 'Blue-Chip Tenants']
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
    { fundName: 'Dubai Residential Tower', investmentDate: 'Jan 2023', commitmentAmount: 500000, capitalCalled: 400000, distributionsPaid: 25000, currentNAV: 410000, irr: 9.2 },
    { fundName: 'Abu Dhabi Mixed-Use Fund', investmentDate: 'Jun 2022', commitmentAmount: 750000, capitalCalled: 600000, distributionsPaid: 80000, currentNAV: 620000, irr: 2.8 },
    { fundName: 'Sharjah Commercial Plaza', investmentDate: 'Mar 2024', commitmentAmount: 300000, capitalCalled: 150000, distributionsPaid: 0, currentNAV: 155000, irr: 3.5 },
    { fundName: 'GCC Real Estate Growth II', investmentDate: 'Oct 2021', commitmentAmount: 1000000, capitalCalled: 1000000, distributionsPaid: 250000, currentNAV: 1050000, irr: 14.1 },
    { fundName: 'DIFC Office Redevelopment', investmentDate: 'Jul 2025', commitmentAmount: 400000, capitalCalled: 100000, distributionsPaid: 0, currentNAV: 98000, irr: -2.0 },
];

export const DOCUMENTS_DATA: DocumentItem[] = [
    { title: 'Q2 2025 Investor Report', type: 'Quarterly Report', fundProject: 'GCC Real Estate Growth II', dateUploaded: '15 Jul 2025', isNew: true },
    { title: 'Capital Call Notice - Oct 2025', type: 'Capital Call', fundProject: 'Dubai Residential Tower', dateUploaded: '01 Oct 2025', isNew: true },
    { title: 'Distribution Statement Q1 2025', type: 'Distribution Statement', fundProject: 'Distribution Statement', dateUploaded: '10 Apr 2025' },
    { title: 'Subscription Agreement', type: 'Legal Agreement', fundProject: 'Sharjah Commercial Plaza', dateUploaded: '03 Mar 2024' },
    { title: 'AGM Minutes - 2024', type: 'Governance Document', fundProject: 'Fundwide', dateUploaded: '20 Dec 2024' },
    { title: 'Q1 2025 Investor Report', type: 'Quarterly Report', fundProject: 'GCC Real Estate Growth II', dateUploaded: '15 Apr 2025' },
    { title: 'Annual Report 2024', type: 'Annual Report', fundProject: 'Fundwide', dateUploaded: '31 Jan 2025' },
];

export const CAPITAL_CALLS_DATA: CapitalCall[] = [
    { date: 'Nov 15, 2025', fundProject: 'Dubai Residential Tower', amountCalled: 50000, dueDate: 'Nov 15, 2025', status: 'Pending' },
    { date: 'Aug 01, 2025', fundProject: 'GCC Real Estate Growth II', amountCalled: 100000, dueDate: 'Aug 01, 2025', status: 'Paid' },
    { date: 'Apr 12, 2025', fundProject: 'Abu Dhabi Mixed-Use Fund', amountCalled: 75000, dueDate: 'Apr 12, 2025', status: 'Late Payment' },
];

export const DISTRIBUTIONS_DATA: Distribution[] = [
    { date: 'Oct 10, 2025', fundProject: 'Dubai Residential Tower', amountPaid: 25000, paymentMethod: 'Bank Transfer' },
    { date: 'Jul 01, 2025', fundProject: 'GCC Real Estate Growth II', amountPaid: 20000, paymentMethod: 'Bank Transfer' },
    { date: 'Jan 12, 2025', fundProject: 'Abu Dhabi Mixed-Use Fund', amountPaid: 30000, paymentMethod: 'Bank Transfer' },
];

export const REPORTS_DATA: Report[] = [
    { title: 'Q3 2025 Fund Report', type: 'Quarterly Report', fundProject: 'Fundwide', date: 'Oct 2025' },
    { title: 'Annual Report 2024', type: 'Annual Report', fundProject: 'Dubai Residential Tower', date: 'Dec 2024' },
    { title: 'Portfolio Update - H1 2025', type: 'Performance Snapshot', fundProject: 'Dubai Residential Tower', date: 'Jul 2025' },
    { title: 'AGM Presentation 2024', type: 'Governance Document', fundProject: 'Fundwide', date: 'Dec 2024' },
];

export const PORTFOLIO_VALUE_DATA = [
    { name: '2019', value: 200 }, { name: '2020', value: 250 },
    { name: '2021', value: 300 }, { name: '2022', value: 320 },
    { name: '2023', value: 450 }, { name: '2024', value: 500 },
    { name: '2025', value: 580 },
];

export const CAPITAL_VS_DISTRIBUTIONS_DATA = [
    { name: '2018', capitalCalled: 400, distributions: 240, nav: 240 },
    { name: '2019', capitalCalled: 300, distributions: 139, nav: 221 },
    { name: '2020', capitalCalled: 200, distributions: 980, nav: 229 },
    { name: '2021', capitalCalled: 278, distributions: 390, nav: 200 },
    { name: '2022', capitalCalled: 189, distributions: 480, nav: 218 },
    { name: '2023', capitalCalled: 239, distributions: 380, nav: 250 },
    { name: '2024', capitalCalled: 349, distributions: 430, nav: 210 },
];

export const ASSET_ALLOCATION_DATA = [
  { name: 'Residential', value: 70 },
  { name: 'Mixed-Use', value: 30 },
];
