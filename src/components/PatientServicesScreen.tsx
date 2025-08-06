import React, { useState } from 'react';
import './PatientServicesScreen.css';

interface PatientServicesScreenProps {
  onNext?: () => void;
  onPrevious?: () => void;
}

interface ServiceOptions {
  [key: string]: boolean;
}

interface LanguageOptions {
  [key: string]: boolean;
}

const PatientServicesScreen: React.FC<PatientServicesScreenProps> = ({ onNext, onPrevious }) => {
  const [selectedServices, setSelectedServices] = useState<ServiceOptions>({
    EMC: false,
    'Personal Injury': false,
    'Urgent Care': false,
    Prenatal: false,
    Pediatrics: false,
    'Health/Wellness/Preventative': false,
    Geriatrics: false,
    'Transportation (Uber, Lyft)': false,
    'Integrated Medicine': false,
    MRI: false,
    'Primary Care': false,
    OBGYN: false,
    'Pain Management': false,
    Orthopedics: false,
    Neurology: false,
    'X-Ray': false
  });

  const [selectedLanguages, setSelectedLanguages] = useState<LanguageOptions>({
    'Spanish Speaking Provider': false,
    'Spanish Speaking Staff': false,
    'French/Creole Speaking Provider': false,
    'French/Creole Speaking Staff': false,
    'Vietnamese Speaking Provider': false,
    'Vietnamese Speaking Staff': false,
    'Russian Speaking Provider': false,
    'Russian Speaking Staff': false,
    'Portuguese Speaking Provider': false,
    'Portuguese Speaking Staff': false,
    Other: false
  });

  const handleServiceToggle = (service: string) => {
    setSelectedServices(prev => ({
      ...prev,
      [service]: !prev[service]
    }));
  };

  const handleLanguageToggle = (language: string) => {
    setSelectedLanguages(prev => ({
      ...prev,
      [language]: !prev[language]
    }));
  };

  const servicesColumn1 = [
    'EMC',
    'Personal Injury',
    'Urgent Care',
    'Prenatal',
    'Pediatrics',
    'Health/Wellness/Preventative',
    'Geriatrics',
    'Transportation (Uber, Lyft)'
  ];

  const servicesColumn2 = [
    'Integrated Medicine',
    'MRI',
    'Primary Care',
    'OBGYN',
    'Pain Management',
    'Orthopedics',
    'Neurology',
    'X-Ray'
  ];

  const languageOptions = [
    'Spanish Speaking Provider',
    'Spanish Speaking Staff',
    'French/Creole Speaking Provider',
    'French/Creole Speaking Staff',
    'Vietnamese Speaking Provider',
    'Vietnamese Speaking Staff',
    'Russian Speaking Provider',
    'Russian Speaking Staff',
    'Portuguese Speaking Provider',
    'Portuguese Speaking Staff',
    'Other'
  ];

  return (
    <div className="services-screen-container">
      {/* Header Section */}
      <header className="services-header">
        <div className="header-left">
          <div className="avatar-container">
            {/* <div className="avatar">
              <div className="avatar-face"></div>
              <div className="avatar-chip"></div>
            </div> */}
          </div>
          <h1 className="services-header-text">Patient Services</h1>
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
      <main className="services-main-content">
        <div className="content-wrapper">
          <div className="services-section">
            <div className="dropdown-header">
              <select className="services-dropdown">
                <option>Services/Techniques offered ▼</option>
              </select>
            </div>

            <div className="services-grid">
              <div className="services-column">
                {servicesColumn1.map(service => (
                  <label key={service} className="service-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedServices[service]}
                      onChange={() => handleServiceToggle(service)}
                    />
                    <span className="checkmark"></span>
                    <span className="service-label">{service}</span>
                  </label>
                ))}
              </div>

              <div className="services-column">
                {servicesColumn2.map(service => (
                  <label key={service} className="service-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedServices[service]}
                      onChange={() => handleServiceToggle(service)}
                    />
                    <span className="checkmark"></span>
                    <span className="service-label">{service}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="add-notes-section">
              <button className="add-notes-button">+Add Notes</button>
            </div>
          </div>

          <div className="languages-section">
            <div className="dropdown-header">
              <select className="languages-dropdown">
                <option>Languages Spoken ▼</option>
              </select>
            </div>

            <div className="languages-list">
              {languageOptions.map(language => (
                <label key={language} className="language-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedLanguages[language]}
                    onChange={() => handleLanguageToggle(language)}
                  />
                  <span className="checkmark"></span>
                  <span className="language-label">{language}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="doctor-section" id='patinet-side-image'>
          {/* <div className="doctor-image">
           
          </div> */}
        </div>
      </main>

      {/* Navigation Buttons */}
      <footer className="services-footer">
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

export default PatientServicesScreen;