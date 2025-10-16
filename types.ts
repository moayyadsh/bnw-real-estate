
export interface NavLink {
  name: string;
  path: string;
}

export enum RegistrationStatus {
  PENDING = 'Pending Review',
  REVIEWING = 'Under Review',
  APPROVED = 'Approved/Rejected',
  REJECTED = 'Rejected'
}

export interface PortfolioItem {
  fundName: string;
  investmentDate: string;
  commitmentAmount: number;
  capitalCalled: number;
  distributionsPaid: number;
  currentNAV: number;
  irr: number;
}

export interface DocumentItem {
  title: string;
  type: string;
  fundProject: string;
  dateUploaded: string;
  isNew?: boolean;
}

export interface CapitalCall {
  date: string;
  fundProject: string;
  amountCalled: number;
  dueDate: string;
  status: 'Pending' | 'Paid' | 'Late Payment';
}

export interface Distribution {
  date: string;
  fundProject: string;
  amountPaid: number;
  paymentMethod: string;
}

export interface Report {
  title: string;
  type: string;
  fundProject: string;
  date: string;
}

export interface Fund {
  name: string;
  image: string;
  status: 'Open for Investment' | 'In Development' | 'Fully Subscribed';
  strategy: string;
  targetIRR: string;
  minInvestment: string;
  highlights: string[];
}
