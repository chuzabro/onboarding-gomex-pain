import React, { useState, useEffect } from 'react';
import './App.css';
import OnboardingScreen from './components/OnboardingScreen';
import OnboardingDetailsScreen from './components/OnboardingDetailsScreen';
import PracticeFormScreen from './components/PracticeFormScreen';
import HoursScreen from './components/HoursScreen';
import ProvidersScreen from './components/ProvidersScreen';
import DesignatedContactsScreen from './components/DesignatedContactsScreen';
import PatientServicesScreen from './components/PatientServicesScreen';
import InsurancePaymentScreen from './components/InsurancePaymentScreen';
import PracticePreferencesScreen from './components/PracticePreferencesScreen';
import OnboardingNotesScreen from './components/OnboardingNotesScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'details' | 'practice' | 'hours' | 'providers' | 'contacts' | 'services' | 'insurance' | 'preferences' | 'notes' | 'complete' | 'submit' | 'final'>('welcome');

  const handleBeginOnboarding = () => {
    console.log('Begin Onboarding clicked!');
    setCurrentScreen('details');
  };

  const handleActivate = () => {
    console.log('Activate clicked!');
    setCurrentScreen('submit');
  };

  const handleSubmissionComplete = () => {
    console.log('Submission complete!');
    setCurrentScreen('final');
  };

  const handleRestartOnboarding = () => {
    console.log('Restarting onboarding!');
    setCurrentScreen('welcome');
  };

  // Auto-transition from submit to final screen after 4 seconds
  useEffect(() => {
    if (currentScreen === 'submit') {
      const timer = setTimeout(() => {
        handleSubmissionComplete();
      }, 4000); // 4 seconds to match the progress animation

      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleNext = () => {
    if (currentScreen === 'details') {
      setCurrentScreen('practice');
    } else if (currentScreen === 'practice') {
      setCurrentScreen('hours');
    } else if (currentScreen === 'hours') {
      setCurrentScreen('providers');
    } else if (currentScreen === 'providers') {
      setCurrentScreen('contacts');
    } else if (currentScreen === 'contacts') {
      setCurrentScreen('services');
    } else if (currentScreen === 'services') {
      setCurrentScreen('insurance');
    } else if (currentScreen === 'insurance') {
      setCurrentScreen('preferences');
    } else if (currentScreen === 'preferences') {
      setCurrentScreen('notes');
    } else if (currentScreen === 'notes') {
      setCurrentScreen('complete');
    }
  };

  const handlePrevious = () => {
    if (currentScreen === 'details') {
      setCurrentScreen('welcome');
    } else if (currentScreen === 'practice') {
      setCurrentScreen('details');
    } else if (currentScreen === 'hours') {
      setCurrentScreen('practice');
    } else if (currentScreen === 'providers') {
      setCurrentScreen('hours');
    } else if (currentScreen === 'contacts') {
      setCurrentScreen('providers');
    } else if (currentScreen === 'services') {
      setCurrentScreen('contacts');
    } else if (currentScreen === 'insurance') {
      setCurrentScreen('services');
    } else if (currentScreen === 'preferences') {
      setCurrentScreen('insurance');
    } else if (currentScreen === 'notes') {
      setCurrentScreen('preferences');
    }
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return (
          <OnboardingScreen 
            onBeginOnboarding={handleBeginOnboarding}
          />
        );
      case 'details':
        return (
          <OnboardingDetailsScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'practice':
        return (
          <PracticeFormScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'hours':
        return (
          <HoursScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'providers':
        return (
          <ProvidersScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'contacts':
        return (
          <DesignatedContactsScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'services':
        return (
          <PatientServicesScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'insurance':
        return (
          <InsurancePaymentScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'preferences':
        return (
          <PracticePreferencesScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'notes':
        return (
          <OnboardingNotesScreen 
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 'complete':
        return (
          <div className="activate-screen">
            {/* Header Section */}
            <header className="activate-header">
              <div className="header-left">
                <div className="avatar-container">
                  {/* <div className="avatar">
                    <div className="avatar-face"></div>
                    <div className="avatar-chip"></div>
                  </div> */}
                </div>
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

            {/* Main Content */}
            <main className="activate-main">
              <div className="activate-content">
                <div className="power-button-container">
                  <div className="power-button" onClick={handleActivate}>
                    <div className="power-icon">
                      <div className="power-circle"></div>
                      <div className="power-line"></div>
                    </div>
                  </div>
                </div>
                <h1 className="activate-text">ACTIVATE</h1>
              </div>
              
              <div className="vr-person-container" id='active-side-image'>
                <div className="vr-person-image-activate"></div>
              </div>
            </main>
          </div>
        );
      case 'submit':
        return (
          <div className="submit-screen">
            {/* Header Section */}
            <header className="submit-header">
              <div className="header-left">
                <div className="avatar-container">
                  {/* <div className="avatar">
                    <div className="avatar-face"></div>
                    <div className="avatar-chip"></div>
                  </div> */}
                </div>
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

            {/* Main Content */}
            <main className="submit-main">
              <div className="submit-content">
                <div className="power-button-container">
                  <div className="power-button-submit">
                    <div className="power-icon">
                      <div className="power-circle"></div>
                      <div className="power-line"></div>
                    </div>
                  </div>
                </div>
                <h1 className="submit-text">SUBMIT</h1>
                <div className="progress-bar-container">
                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                </div>
              </div>
              
              <div className="vr-person-container">
                <div className="vr-person-image-submit"></div>
              </div>
            </main>
          </div>
        );
      case 'final':
        return (
          <div className="final-screen">
            <main className="final-main">
              <div className="final-content">
                <h1 className="gomax-text">GoMAX</h1>
                <p className="tagline-text">
                  A <span className="friend-text">friend</span> when you need one.
                </p>
                <div className="avatar-large-container">
                  {/* <div className="avatar-large">
                    <div className="avatar-large-face"></div>
                    <div className="avatar-large-chip"></div>
                  </div> */}
                </div>
                <button className="restart-button" onClick={handleRestartOnboarding}>
                  Start New Onboarding
                </button>
              </div>
            </main>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="App">
      {renderCurrentScreen()}
    </div>
  );
}

export default App;