import React, { useState } from 'react';
import './DesignatedContactsScreen.css';

interface DesignatedContactsScreenProps {
  onNext?: () => void;
  onPrevious?: () => void;
}

interface ContactData {
  lastName: string;
  firstName: string;
  title: string;
  directPhone: string;
  directEmail: string;
  cellPhone: string;
  additionalPhone: string;
  additionalEmail: string;
}

const DesignatedContactsScreen: React.FC<DesignatedContactsScreenProps> = ({ onNext, onPrevious }) => {
  const [contactData, setContactData] = useState<ContactData>({
    lastName: '',
    firstName: '',
    title: '',
    directPhone: '',
    directEmail: '',
    cellPhone: '',
    additionalPhone: '',
    additionalEmail: ''
  });

  const handleInputChange = (field: keyof ContactData, value: string) => {
    setContactData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const titleOptions = [
    'Owner',
    'Director',
    'Manager',
    'Staff'
  ];

  return (
    <div className="contacts-screen-container">
      {/* Header Section */}
      <header className="contacts-header">
        <div className="header-left">
          <div className="avatar-container">
            {/* <div className="avatar">
              <div className="avatar-face"></div>
              <div className="avatar-chip"></div>
            </div> */}
          </div>
          <h1 className="contacts-header-text">Designated Contacts</h1>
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
      <main className="contacts-main-content">
        <div className="form-section">
          <div className="question-section">
            <h2>Where and who do we refer the patients!?</h2>
          </div>

          <div className="form-container">
            <div className="form-fields">
              <div className="name-row">
                <div className="field-group half-width">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Contact Last Name"
                    value={contactData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                  />
                </div>
                <div className="field-group half-width">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Contact First Name"
                    value={contactData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <div className="title-dropdown">
                  <select
                    className="form-select"
                    value={contactData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                  >
                    <option value="">Title/Occupation ▼</option>
                    {titleOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <div className="dropdown-options">
                    <span>Owner, Director, Manager, Staff</span>
                  </div>
                </div>
              </div>

              <div className="field-group">
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Direct Phone"
                  value={contactData.directPhone}
                  onChange={(e) => handleInputChange('directPhone', e.target.value)}
                />
              </div>

              <div className="field-group">
                <input
                  type="email"
                  className="form-input"
                  placeholder="Direct Email"
                  value={contactData.directEmail}
                  onChange={(e) => handleInputChange('directEmail', e.target.value)}
                />
              </div>

              <div className="field-group">
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Cell Phone"
                  value={contactData.cellPhone}
                  onChange={(e) => handleInputChange('cellPhone', e.target.value)}
                />
              </div>

              <div className="field-group">
                <button className="add-button">+Additional Phone Number</button>
              </div>

              <div className="field-group">
                <button className="add-button">+Additional Email</button>
              </div>
            </div>
          </div>
        </div>

        <div className="image-section">
          <div className="add-provider-circle">
            <span>+Add Provider</span>
          </div>
          <div className="doctor-image" id="designated-contacts-doctor-image">
           
          </div>
        </div>
      </main>

      {/* Navigation Buttons */}
      <footer className="contacts-footer">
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

export default DesignatedContactsScreen;