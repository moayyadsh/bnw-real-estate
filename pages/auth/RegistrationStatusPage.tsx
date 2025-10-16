
import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegistrationStatus } from '../../types';
import { AuthContext } from '../../App';

const RegistrationStatusPage: React.FC = () => {
    const navigate = useNavigate();
    const authContext = useContext(AuthContext);

    if (!authContext) {
        return <div>Loading...</div>; // Should not happen in practice
    }

    const { registrationStatus: status, setRegistrationStatus: setStatus } = authContext;

    useEffect(() => {
        // Simulate the review process
        if (status === RegistrationStatus.PENDING) {
            setTimeout(() => setStatus(RegistrationStatus.REVIEWING), 3000);
        } else if (status === RegistrationStatus.REVIEWING) {
            // Randomly approve or reject
            const decision = Math.random() > 0.3 ? RegistrationStatus.APPROVED : RegistrationStatus.REJECTED;
            setTimeout(() => setStatus(decision), 4000);
        }
    }, [status, setStatus]);

    const getStatusIndex = () => {
        switch(status) {
            case RegistrationStatus.PENDING: return 0;
            case RegistrationStatus.REVIEWING: return 1;
            case RegistrationStatus.APPROVED: return 2;
            case RegistrationStatus.REJECTED: return 2; // Visually at the same step
            default: return 0;
        }
    }
    const statusIndex = getStatusIndex();

    const renderContent = () => {
        switch(status) {
            case RegistrationStatus.PENDING:
                return { title: "Registration Submitted", message: "Your registration has been submitted successfully. Our compliance team will review your information and supporting documents. You will be notified by email once your account is approved." };
            case RegistrationStatus.REVIEWING:
                return { title: "Under Review", message: "Your registration is now under compliance review." };
            case RegistrationStatus.APPROVED:
                return { title: "Approved!", message: "Welcome, Investor Name." };
            case RegistrationStatus.REJECTED:
                return { title: "Registration Rejected", message: "Your registration could not be approved due to missing or invalid information." };
        }
    }

    const { title, message } = renderContent();
    const isRejected = status === RegistrationStatus.REJECTED;
    const isApproved = status === RegistrationStatus.APPROVED;

    return (
        <div 
            className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center font-sans text-white p-4"
            style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=998')" }}
        >
            <div className="absolute inset-0 bg-black/70"></div>
            <div className="relative z-10 w-full max-w-4xl text-center">
                <h1 className="text-5xl font-serif font-bold mb-12">{title}</h1>

                {/* Status Stepper */}
                <div className="relative mb-12">
                    <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-600 -translate-y-1/2"></div>
                    <div className={`absolute left-0 top-1/2 h-0.5 bg-brand-gold -translate-y-1/2 transition-all duration-500`} style={{ width: `${statusIndex * 50}%` }}></div>
                     {isRejected && <div className={`absolute right-0 top-1/2 h-0.5 bg-red-500 -translate-y-1/2 transition-all duration-500`} style={{ width: '50%' }}></div>}
                    <div className="relative flex justify-between">
                        {['Pending Review', 'Under Review', 'Approved/Rejected'].map((step, i) => (
                            <div key={step} className="flex flex-col items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${isRejected && i===2 ? 'bg-red-500' : (i <= statusIndex ? 'bg-brand-gold' : 'bg-gray-600')}`}>
                                    {i < statusIndex && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                </div>
                                <p className="mt-2 text-sm md:text-base">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="text-lg text-gray-300 mb-4">Thank you for registering!</p>
                <p className="text-xl mb-8">{message}</p>
                <p className="text-sm text-gray-400 mb-12 max-w-2xl mx-auto">Please allow up to 5 business days for review. Access to investment opportunities is restricted until approval.</p>

                {isApproved && <button onClick={() => navigate('/login')} className="bg-brand-gold text-white font-bold py-3 px-8 rounded-md hover:bg-opacity-90 transition-colors">Go to Dashboard</button>}
                {isRejected && (
                    <div className="flex justify-center space-x-4">
                        <button onClick={() => navigate('/upload-documents')} className="bg-brand-gold text-white font-bold py-3 px-8 rounded-md hover:bg-opacity-90 transition-colors">Resubmit Documents</button>
                        <button className="bg-transparent border border-white text-white font-bold py-3 px-8 rounded-md hover:bg-white hover:text-black transition-colors">Contact Compliance Team</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegistrationStatusPage;
