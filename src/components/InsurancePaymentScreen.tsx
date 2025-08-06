import React, { useState } from 'react';
import './InsurancePaymentScreen.css';

interface InsurancePaymentScreenProps {
  onNext?: () => void;
  onPrevious?: () => void;
}

interface PaymentOptions {
  [key: string]: boolean;
}

interface InsuranceOptions {
  [key: string]: boolean;
}

const InsurancePaymentScreen: React.FC<InsurancePaymentScreenProps> = ({ onNext, onPrevious }) => {
  const [selectedPaymentOptions, setSelectedPaymentOptions] = useState<PaymentOptions>({
    Medpay: false,
    'PIP (Personal Injury Protection)': false,
    'LOP (or contractual medical lien)': false,
    'Membership Plan': false,
    'Cash Only': false,
    'Medical Insurance Accepted': false
  });

  const [selectedInsuranceOptions, setSelectedInsuranceOptions] = useState<InsuranceOptions>({
    // Column 1
    'Medicaid': false,
    'Aetna_1': false,
    'Aetna_2': false,
    'Other_1': false,
    // Column 2
    'Aetna_3': false,
    'Aetna_4': false,
    'Aetna_5': false,
    'Other_2': false,
    // Column 3
    'Aetna_6': false,
    'Aetna_7': false,
    'Aetna_8': false,
    'Other_3': false,
    // Column 4
    'Medicare': false,
    'Aetna_9': false,
    'Aetna_10': false,
    'Other_4': false
  });

  const handlePaymentToggle = (option: string) => {
    setSelectedPaymentOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleInsuranceToggle = (option: string) => {
    setSelectedInsuranceOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const paymentOptions = [
    'Medpay',
    'PIP (Personal Injury Protection)',
    'LOP (or contractual medical lien)',
    'Membership Plan',
    'Cash Only',
    'Medical Insurance Accepted'
  ];

  const insuranceColumns = [
    {
      title: 'Medicaid',
      options: ['Medicaid', 'Aetna', 'Aetna', 'Other']
    },
    {
      title: 'Aetna',
      options: ['Aetna', 'Aetna', 'Aetna', 'Other']
    },
    {
      title: 'Aetna',
      options: ['Aetna', 'Aetna', 'Aetna', 'Other']
    },
    {
      title: 'Medicare',
      options: ['Medicare', 'Aetna', 'Aetna', 'Other']
    }
  ];

  return (
    <div className="insurance-screen-container">
      {/* Header Section */}
      <header className="insurance-header">
        <div className="header-left">
          <div className="avatar-container">
            {/* <div className="avatar">
              <div className="avatar-face"></div>
              <div className="avatar-chip"></div>
            </div> */}
          </div>
          <h1 className="insurance-header-text">Insurance/Payment Accepted</h1>
        </div>
        <div className="header-right">
          <span className="digital-onboarding">Digital Onboarding</span>
          {/* <div className="fingerprint-icon">
            <svg viewBox="0 0 100 100" className="fingerprint-svg">
              <path d="M50 10 C70 10, 85 25, 85 45 C85 65, 70 80, 50 80 C30 80, 15 65, 15 45 C15 25, 30 10, 50 10 Z" 
                    fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M50 20 C65 20, 75 30, 75 45 C75 60, 65 70, 50 70 C35 70, 25 60, 25 45 C25 30, 35 20, 50 20 Z" 
                    fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M50 30 C60 30, 65 35, 65 45 C65 55, 60 60, 50 60 C40 60, 35 55, 35 45 C35 35, 40 30, 50 30 Z" 
                    fill="none" stroke="currentColor" strokeWidth="2"/>
              <circle cx="50" cy="45" r="5" fill="currentColor"/>
            </svg>
          </div> */}
                      <div className="fingerprint-icon">
  <svg viewBox="0 0 170 170" className="fingerprint-svg" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M100,20 
           C135,20 160,45 160,80 
           C160,120 140,170 100,170 
           C60,170 40,120 40,80 
           C40,45 65,20 100,20Z" />
      <path d="M100,30 
           C130,30 150,50 150,80 
           C150,110 135,160 100,160 
           C65,160 50,110 50,80 
           C50,50 70,30 100,30Z" />
      <path d="M100,40 
           C125,40 140,60 140,80 
           C140,100 130,150 100,150 
           C70,150 60,100 60,80 
           C60,60 75,40 100,40Z" />
      <path d="M100,50 
           C120,50 130,65 130,80 
           C130,95 125,140 100,140 
           C75,140 70,95 70,80 
           C70,65 80,50 100,50Z" />
      <path d="M100,60 
           C115,60 120,70 120,80 
           C120,90 120,130 100,130 
           C80,130 80,90 80,80 
           C80,70 85,60 100,60Z" />
      <path d="M100,70 
           C110,70 115,75 115,80 
           C115,85 115,120 100,120 
           C85,120 85,85 85,80 
           C85,75 90,70 100,70Z" />
      <path d="M100,80 
           C105,80 110,82 110,85 
           C110,88 110,110 100,110 
           C90,110 90,88 90,85 
           C90,82 95,80 100,80Z" />
    </g>
  </svg>
</div>
        </div>
      </header>

      {/* Progress Indicators */}
      <div className="progress-section">
        <div className="progress-indicators">
          <div className="progress-dot completed"></div>
          <div className="progress-dot completed"></div>
          <div className="progress-dot completed"></div>
          <div className="progress-dot completed"></div>
          <div className="progress-dot completed"></div>
        </div>
      </div>

      {/* Main Content */}
      <main className="insurance-main-content">
        <div className="content-wrapper">
          <div className="payment-section">
            <div className="payment-options">
              {paymentOptions.map((option, index) => (
                <label key={option} className="payment-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedPaymentOptions[option]}
                    onChange={() => handlePaymentToggle(option)}
                  />
                  <span className="checkmark"></span>
                  <span className="payment-label">{option}</span>
                  {option === 'Medical Insurance Accepted' && (
                    <span className="dropdown-arrow">▼</span>
                  )}
                </label>
              ))}
            </div>

            <div className="insurance-grid">
              {insuranceColumns.map((column, columnIndex) => (
                <div key={columnIndex} className="insurance-column">
                  {column.options.map((option, optionIndex) => {
                    const uniqueKey = `${option}_${columnIndex}_${optionIndex}`;
                    return (
                      <label key={uniqueKey} className="insurance-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedInsuranceOptions[uniqueKey] || false}
                          onChange={() => handleInsuranceToggle(uniqueKey)}
                        />
                        <span className="checkmark"></span>
                        <span className="insurance-label">{option}</span>
                      </label>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="doctor-section" id='paymant-side-image'>
          {/* <div className="doctor-image">
           
          </div> */}
        </div>
      </main>

      {/* Navigation Buttons */}
      <footer className="insurance-footer">
        <div className="navigation-buttons">
          {onPrevious && (
            <button className="nav-button prev-button" onClick={onPrevious}>
              Previous
            </button>
          )}
          {onNext && (
            <button className="nav-button next-button" onClick={onNext}>
              Next
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default InsurancePaymentScreen;