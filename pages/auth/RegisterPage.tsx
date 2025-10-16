
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const [isIndividual, setIsIndividual] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      navigate('/upload-documents');
  }

  const renderIndividualForm = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input type="text" placeholder="First Name" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
        <input type="text" placeholder="Last Name" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <input type="date" placeholder="Date of Birth" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
        <select className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold">
          <option>Nationality</option>
          <option>United Arab Emirates</option>
          <option>United States</option>
          <option>United Kingdom</option>
        </select>
      </div>
      <input type="text" placeholder="Address Line 1" className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      <input type="text" placeholder="Address Line 2" className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="flex">
            <span className="inline-flex items-center px-3 text-sm text-gray-300 bg-gray-700 border border-r-0 border-gray-600 rounded-l-md">+971</span>
            <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-r-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
        </div>
        <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      </div>
    </>
  );

  const renderInstitutionForm = () => (
    <>
      <input type="text" placeholder="Entity Name" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      <select className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold">
          <option>Legal Structure (LLC, Partnership, Fund, etc.)</option>
          <option>LLC</option>
          <option>Partnership</option>
          <option>Fund</option>
      </select>
      <input type="text" placeholder="Registration / License Number" className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      <select className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold">
          <option>Country of Incorporation</option>
          <option>United Arab Emirates</option>
          <option>United States</option>
          <option>United Kingdom</option>
      </select>
      <input type="text" placeholder="Registered Address" className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
      <input type="text" placeholder="Authorized Signatory Name" className="w-full mt-6 px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
    </>
  );

  return (
    <div className="min-h-screen bg-dashboard-bg text-white font-sans py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-serif font-bold text-center mb-8">Registration Page</h1>
        <div className="bg-dashboard-card p-8 rounded-lg shadow-xl">
          <div className="flex justify-center items-center space-x-8 mb-8 border-b border-gray-700 pb-6">
            <label className="flex items-center cursor-pointer">
              <input type="radio" name="entityType" checked={isIndividual} onChange={() => setIsIndividual(true)} className="form-radio h-5 w-5 text-brand-gold bg-gray-700 border-gray-600 focus:ring-brand-gold"/>
              <span className="ml-2 text-lg">Register as an Individual</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="radio" name="entityType" checked={!isIndividual} onChange={() => setIsIndividual(false)} className="form-radio h-5 w-5 text-brand-gold bg-gray-700 border-gray-600 focus:ring-brand-gold"/>
              <span className="ml-2 text-lg">Register as an Institution/Entity</span>
            </label>
          </div>

          <form onSubmit={handleSubmit}>
            {isIndividual ? renderIndividualForm() : renderInstitutionForm()}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <input type="password" placeholder="Password" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
                <input type="password" placeholder="Confirm Password" className="w-full px-4 py-3 bg-dashboard-card text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold" />
            </div>
            <button type="submit" className="w-full mt-8 bg-brand-gold text-white font-bold py-3 rounded-md hover:bg-opacity-90 transition-all duration-300">
              Next: Upload Documents
            </button>
             <p className="text-center mt-4 text-sm text-gray-400">
                Already have an account? <Link to="/login" className="text-brand-gold hover:underline">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
