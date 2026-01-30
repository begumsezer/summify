import React from 'react';
import Login from './Login.jsx';
import Dashboard from './App.jsx';
import Meetings from './Meetings.jsx';
import MeetingDetails from './MeetingDetails.jsx';


import NewMeeting from './NewMeeting.jsx';
import Processing from './Processing.jsx';
import Settings from './Settings.jsx';
import ChangePassword from './ChangePassword.jsx';

function MainApp() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState('dashboard');
  const [selectedMeeting, setSelectedMeeting] = React.useState(null);
  const [processingMeetingData, setProcessingMeetingData] = React.useState(null);
  const [currentUser, setCurrentUser] = React.useState(null);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setCurrentUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentPage('dashboard');
  };

  const navigateTo = (page, meetingData = null) => {
    setCurrentPage(page);
    if (page === 'processing') {
      setProcessingMeetingData(meetingData);
    } else {
      setSelectedMeeting(meetingData);
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  if (currentPage === 'dashboard') {
    return <Dashboard activePage="dashboard" onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} onMeetingClick={(meeting) => {
      if (meeting.status === 'Completed') {
        navigateTo('meeting-details', meeting);
      }
    }} />;
  }

  if (currentPage === 'meetings') {
    return <Meetings onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} onMeetingClick={(meeting) => {
      if (meeting.status === 'Completed') {
        navigateTo('meeting-details', meeting);
      }
    }} />;
  }

  if (currentPage === 'new-meeting') {
    return <NewMeeting onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} />;
  }

  if (currentPage === 'processing' && processingMeetingData) {
    return <Processing meetingData={processingMeetingData} onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} activePage="processing" />;
  }

  if (currentPage === 'meeting-details' && selectedMeeting) {
    return <MeetingDetails meeting={selectedMeeting} onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} />;
  }

  if (currentPage === 'settings') {
    return <Settings activePage="settings" onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} />;
  }

  if (currentPage === 'change-password') {
    return <ChangePassword activePage="settings" onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} />;
  }

  return <Meetings onNavigate={navigateTo} onLogout={handleLogout} currentUser={currentUser} onMeetingClick={(meeting) => {
    if (meeting.status === 'Completed') {
      navigateTo('meeting-details', meeting);
    }
  }} />;
}

export default MainApp;

