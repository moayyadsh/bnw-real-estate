
import React from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../../components/FileUpload';

const UploadDocumentsPage: React.FC = () => {
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/registration-status');
    }

  return (
    <div className="min-h-screen bg-dashboard-bg text-white font-sans py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-serif font-bold text-center mb-8">Upload Documents</h1>
        <div className="bg-dashboard-card p-8 rounded-lg shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <FileUpload label="Upload Government ID/Passport" description="Maximum file size 5mb" />
            <FileUpload label="Upload Proof of Address" description="utility bill, bank statement (Maximum file size 5mb)" />
            <FileUpload label="Upload Certificate of Incorporation, Board Resolution, Beneficial Owner List" description="For institutional investors (Maximum file size 5mb)" />

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tax Identification Number (if applicable)</label>
                <input type="text" className="w-full px-4 py-2 bg-dashboard-bg text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">FATCA/CRS Declarations (U.S./OECD compliance)</label>
                <select className="w-full px-4 py-2 bg-dashboard-bg text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold mb-2">
                    <option>Are you a U.S. Person for tax purposes? Yes / No</option>
                    <option>Yes</option>
                    <option>No</option>
                </select>
                <select className="w-full px-4 py-2 bg-dashboard-bg text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold">
                    <option>Are you subject to CRS reporting? Yes / No</option>
                    <option>Yes</option>
                    <option>No</option>
                </select>
            </div>
             
             <FileUpload label="Upload W-9 (U.S.) or self-certification form (OECD CRS)" description="If Yes to above (Maximum file size 5mb)" />


            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Politically Exposed Person (PEP) Status Declaration</label>
                <select className="w-full px-4 py-2 bg-dashboard-bg text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold">
                    <option>Are you, or have you been, a Politically Exposed Person (PEP)?</option>
                    <option>Yes</option>
                    <option>No</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Source of Funds / Source of Wealth Declaration</label>
                <select className="w-full px-4 py-2 bg-dashboard-bg text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold">
                    <option>Salary, Business Income, Investment Returns, Inheritance, Other</option>
                </select>
            </div>

            <FileUpload label="Supporting evidence" description="bank statement, audited accounts, etc. (Maximum file size 5mb)" />

            <button type="submit" className="w-full bg-brand-gold text-white font-bold py-3 rounded-md hover:bg-opacity-90 transition-all duration-300">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadDocumentsPage;
