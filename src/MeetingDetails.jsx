import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

const Sidebar = ({ onNavigate, activePage }) => {
  return (
    <div className="w-[260px] h-screen fixed left-0 top-0 bg-gradient-to-b from-[#667EEA] to-[#764BA2] p-6">
      <div className="mb-12 flex items-center gap-3">
        <svg width="64" height="64" viewBox="0 0 219 219" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.9" d="M34.2188 88.9688C34.2188 85.1891 31.1547 82.125 27.375 82.125C23.5953 82.125 20.5312 85.1891 20.5312 88.9688V130.031C20.5312 133.811 23.5953 136.875 27.375 136.875C31.1547 136.875 34.2188 133.811 34.2188 130.031V88.9688Z" fill="white" />
          <path opacity="0.8" d="M54.75 75.2812C54.75 71.5016 51.6859 68.4375 47.9062 68.4375C44.1266 68.4375 41.0625 71.5016 41.0625 75.2812V143.719C41.0625 147.498 44.1266 150.562 47.9062 150.562C51.6859 150.562 54.75 147.498 54.75 143.719V75.2812Z" fill="white" />
          <path opacity="0.7" d="M75.2812 61.5938C75.2812 57.8141 72.2172 54.75 68.4375 54.75C64.6578 54.75 61.5938 57.8141 61.5938 61.5938V157.406C61.5938 161.186 64.6578 164.25 68.4375 164.25C72.2172 164.25 75.2812 161.186 75.2812 157.406V61.5938Z" fill="white" />
          <path opacity="0.6" d="M95.8125 82.125C95.8125 78.3453 92.7484 75.2812 88.9688 75.2812C85.1891 75.2812 82.125 78.3453 82.125 82.125V136.875C82.125 140.655 85.1891 143.719 88.9688 143.719C92.7484 143.719 95.8125 140.655 95.8125 136.875V82.125Z" fill="white" />
          <path opacity="0.487784" d="M116.344 88.9688C120.123 88.9688 123.188 85.9047 123.188 82.125C123.188 78.3453 120.123 75.2812 116.344 75.2812C112.564 75.2812 109.5 78.3453 109.5 82.125C109.5 85.9047 112.564 88.9688 116.344 88.9688Z" fill="white" />
          <path opacity="0.437784" d="M123.188 116.344C126.967 116.344 130.031 113.28 130.031 109.5C130.031 105.72 126.967 102.656 123.188 102.656C119.408 102.656 116.344 105.72 116.344 109.5C116.344 113.28 119.408 116.344 123.188 116.344Z" fill="white" />
          <path opacity="0.412216" d="M130.031 143.719C133.811 143.719 136.875 140.655 136.875 136.875C136.875 133.095 133.811 130.031 130.031 130.031C126.252 130.031 123.188 133.095 123.188 136.875C123.188 140.655 126.252 143.719 130.031 143.719Z" fill="white" />
          <path opacity="0.9" d="M157.406 85.5469C163.076 85.5469 167.672 80.9508 167.672 75.2812C167.672 69.6117 163.076 65.0156 157.406 65.0156C151.737 65.0156 147.141 69.6117 147.141 75.2812C147.141 80.9508 151.737 85.5469 157.406 85.5469Z" fill="white" />
          <path opacity="0.9" d="M177.938 75.2812H205.312" stroke="white" strokeWidth="2.625" strokeLinecap="round" />
          <path opacity="0.9" d="M157.406 119.766C163.076 119.766 167.672 115.17 167.672 109.5C167.672 103.83 163.076 99.2344 157.406 99.2344C151.737 99.2344 147.141 103.83 147.141 109.5C147.141 115.17 151.737 119.766 157.406 119.766Z" fill="white" />
          <path opacity="0.9" d="M177.938 109.5H198.469" stroke="white" strokeWidth="2.625" strokeLinecap="round" />
          <path opacity="0.9" d="M157.406 153.984C163.076 153.984 167.672 149.388 167.672 143.719C167.672 138.049 163.076 133.453 157.406 133.453C151.737 133.453 147.141 138.049 147.141 143.719C147.141 149.388 151.737 153.984 157.406 153.984Z" fill="white" />
          <path opacity="0.9" d="M177.938 143.719H205.312" stroke="white" strokeWidth="2.625" strokeLinecap="round" />
        </svg>
        <div>
          <h1 className="text-white text-[36px] font-bold leading-none">Summify</h1>
          <p className="text-[14px] mt-0.5" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>AI Meeting Intelligence</p>
        </div>
      </div>

      <nav className="space-y-2">
        <button
          onClick={() => onNavigate && onNavigate('dashboard')}
          className={`flex items-center gap-3 h-12 px-4 rounded-2xl w-full transition-colors ${activePage === 'dashboard'
            ? 'text-white'
            : 'text-[#EDE9FE] hover:bg-white hover:bg-opacity-10'
            }`}
          style={activePage === 'dashboard' ? { backgroundColor: 'rgba(255, 255, 255, 0.20)' } : {}}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => onNavigate && onNavigate('meetings')}
          className={`flex items-center gap-3 h-12 px-4 rounded-2xl w-full transition-colors ${activePage === 'meetings'
            ? 'text-white'
            : 'text-[#EDE9FE] hover:bg-white hover:bg-opacity-10'
            }`}
          style={activePage === 'meetings' ? { backgroundColor: 'rgba(255, 255, 255, 0.20)' } : {}}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>Meetings</span>
        </button>

        <button
          onClick={() => onNavigate && onNavigate('new-meeting')}
          className={`flex items-center gap-3 h-12 px-4 rounded-2xl w-full transition-colors ${activePage === 'new-meeting'
            ? 'text-white'
            : 'text-[#EDE9FE] hover:bg-white hover:bg-opacity-10'
            }`}
          style={activePage === 'new-meeting' ? { backgroundColor: 'rgba(255, 255, 255, 0.20)' } : {}}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>New Meeting</span>
        </button>

        <button
          onClick={() => onNavigate && onNavigate('settings')}
          className={`flex items-center gap-3 h-12 px-4 rounded-2xl w-full transition-colors ${activePage === 'settings'
            ? 'text-white'
            : 'text-[#EDE9FE] hover:bg-white hover:bg-opacity-10'
            }`}
          style={activePage === 'settings' ? { backgroundColor: 'rgba(255, 255, 255, 0.20)' } : {}}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );
};

const TopHeader = ({ onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="h-[72px] bg-white border-b border-[#EEF2F7] flex items-center justify-between px-8">
      <div>
        <h1 className="text-[24px] font-semibold text-[#111827]">Dashboard</h1>
        <p className="text-[14px] text-[#6B7280]">Admin Overview</p>
      </div>

      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 rounded-full bg-[#6366F1] flex items-center justify-center text-white font-medium">
            AD
          </div>
          <svg className="w-4 h-4 text-[#6B7280]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {showDropdown && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowDropdown(false)}
            />
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] border border-[#EEF2F7] py-2 z-20">
              <button
                onClick={() => {
                  setShowDropdown(false);
                  onLogout && onLogout();
                }}
                className="w-full px-4 py-2.5 text-left flex items-center gap-3 text-[#EF4444] hover:bg-[#FEF2F2] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const InfoCard = ({ icon, iconBg, iconColor, label, value }) => {
  return (
    <div className="bg-white border border-[#EEF2F7] rounded-2xl p-5 shadow-[0_10px_25px_rgba(0,0,0,0.05)] flex items-center gap-4">
      <div className={`w-12 h-12 ${iconBg} rounded-[14px] flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-[#6B7280] mb-1">{label}</p>
        <p className="text-[#111827] font-semibold text-lg">{value}</p>
      </div>
    </div>
  );
};

const KeyMomentRow = ({ number, text, time }) => {
  return (
    <div className="bg-[#F9FAFB] rounded-2xl p-4 flex items-center gap-4">
      <div className="w-9 h-9 bg-[#E0EAFF] rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-[#4F46E5] font-semibold">{number}</span>
      </div>
      <div className="flex-1">
        <p className="text-[#1F2937] font-medium">{text}</p>
      </div>
      <div className="flex items-center gap-1.5 text-[#6B7280] flex-shrink-0">
        <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-sm">{time}</span>
      </div>
    </div>
  );
};

const ActionItemRow = ({ title, assignee, dueDate }) => {
  return (
    <div className="bg-white border border-[#EEF2F7] rounded-2xl p-5">
      <p className="text-[#111827] font-semibold mb-3">{title}</p>
      <div className="flex items-center gap-4 text-sm text-[#6B7280]">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{assignee}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{dueDate}</span>
        </div>
      </div>
    </div>
  );
};

const LogoutModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-[#111827] bg-opacity-35" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] w-full max-w-[560px] mx-4">
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h2 className="text-[20px] font-semibold text-[#111827]">Logout from your account?</h2>
            <button
              onClick={onClose}
              className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-[#6B7280] mb-6">
            You will need to log in again to access the dashboard.
          </p>
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 h-12 rounded-full border border-[#EEF2F7] bg-white text-[#1F2937] font-medium hover:bg-[#F6F7FB] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-6 h-12 rounded-full bg-[#2563EB] text-white font-medium hover:bg-[#1D4ED8] transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function MeetingDetails({ meeting, onNavigate, onLogout }) {
  const [transcriptSearch, setTranscriptSearch] = React.useState('');
  const [showLogoutModal, setShowLogoutModal] = React.useState(false);
  const [meetingData, setMeetingData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    if (meeting?.rawData?.id) {
      fetchMeetingDetails(meeting.rawData.id);
    } else if (meeting?.id) {
      fetchMeetingDetails(meeting.id);
    }
  }, [meeting]);

  const fetchMeetingDetails = async (meetingId) => {
    try {
      setLoading(true);

      // Fetch meeting data (explicitly include full_transcript)
      const { data: meeting, error: meetingError } = await supabase
        .from('meetings')
        .select('*, full_transcript')
        .eq('id', meetingId)
        .single();

      if (meetingError) {
        console.error('❌ Meeting details yükleme hatası:', meetingError);
        setLoading(false);
        return;
      }

      // Fetch key moments
      const { data: moments, error: momentsError } = await supabase
        .from('key_moments')
        .select('*')
        .eq('meeting_id', meetingId)
        .order('created_at', { ascending: true });

      if (momentsError) {
        console.error('❌ Key moments yükleme hatası:', momentsError);
      }

      // Fetch action items
      const { data: actions, error: actionsError } = await supabase
        .from('action_items')
        .select('*')
        .eq('meeting_id', meetingId)
        .order('created_at', { ascending: true });

      if (actionsError) {
        console.error('❌ Action items yükleme hatası:', actionsError);
      }

      // Combine all data
      const combinedData = {
        ...meeting,
        key_moments: moments || [],
        action_items: actions || []
      };

      console.log('✅ Meeting details yüklendi:', combinedData);
      setMeetingData(combinedData);
    } catch (error) {
      console.error('❌ Beklenmeyen hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopySummary = () => {
    const summaryText = meetingData?.summary || meetingData?.ai_summary || "No summary available yet.";
    navigator.clipboard.writeText(summaryText);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this meeting? This will also delete all related key moments and action items.')) {
      try {
        // 1. Delete key moments first
        const { error: momentsError } = await supabase
          .from('key_moments')
          .delete()
          .eq('meeting_id', meetingData.id);

        if (momentsError) {
          console.error('❌ Key moments silme hatası:', momentsError);
        } else {
          console.log('✅ Key moments silindi');
        }

        // 2. Delete action items
        const { error: actionsError } = await supabase
          .from('action_items')
          .delete()
          .eq('meeting_id', meetingData.id);

        if (actionsError) {
          console.error('❌ Action items silme hatası:', actionsError);
        } else {
          console.log('✅ Action items silindi');
        }

        // 3. Finally delete the meeting
        const { error: meetingError } = await supabase
          .from('meetings')
          .delete()
          .eq('id', meetingData.id);

        if (meetingError) {
          console.error('❌ Meeting silme hatası:', meetingError);
          alert('Failed to delete meeting');
        } else {
          console.log('✅ Meeting ve tüm ilişkili veriler silindi');
          alert('Meeting deleted successfully');
          onNavigate('meetings');
        }
      } catch (error) {
        console.error('❌ Beklenmeyen delete hatası:', error);
        alert('An error occurred while deleting the meeting');
      }
    }
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    if (onLogout) {
      onLogout();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#6B7280]">
          <svg className="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Loading meeting details...</span>
        </div>
      </div>
    );
  }

  if (!meetingData) {
    return (
      <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#6B7280] mb-4">Meeting not found</p>
          <button
            onClick={() => onNavigate('meetings')}
            className="px-6 py-2 bg-[#6366F1] text-white rounded-full hover:bg-[#4F46E5]"
          >
            Back to Meetings
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const keyMoments = meetingData?.key_moments || [];
  const actionItems = meetingData?.action_items || [];
  const transcript = meetingData?.transcript || meetingData?.full_transcript || '';

  // Debug: Check transcript data
  console.log('📝 Transcript check:', {
    hasTranscript: !!transcript,
    transcriptLength: transcript?.length,
    transcriptPreview: transcript?.substring(0, 100),
    fullMeetingData: meetingData
  });

  // Format transcript with purple bold timestamps and search highlighting
  const formatTranscript = (text, searchTerm) => {
    if (!text) return null;

    // Split by lines and format each line
    const lines = text.split('\n');

    // Filter lines if search term exists
    const filteredLines = searchTerm
      ? lines.filter(line => line.toLowerCase().includes(searchTerm.toLowerCase()))
      : lines;

    if (searchTerm && filteredLines.length === 0) {
      return (
        <p className="text-[#9CA3AF] italic text-center py-8 font-sans">
          No results found for "{searchTerm}"
        </p>
      );
    }

    return filteredLines.map((line, index) => {
      // Regex to match timestamps like [00:00], [12:34], etc.
      const timestampRegex = /(\[\d{1,2}:\d{2}(?::\d{2})?\])/;
      const parts = line.split(timestampRegex);

      return (
        <p key={index} className="mb-3">
          {parts.map((part, i) => {
            // Check if this part is a timestamp
            if (part.match(/^\[\d{1,2}:\d{2}(?::\d{2})?\]$/)) {
              return (
                <span key={i} className="text-[#7C3AED] font-bold">
                  {part}
                </span>
              );
            }

            // Highlight search term if exists
            if (searchTerm && part.toLowerCase().includes(searchTerm.toLowerCase())) {
              const regex = new RegExp(`(${searchTerm})`, 'gi');
              const highlightedParts = part.split(regex);

              return (
                <span key={i}>
                  {highlightedParts.map((chunk, j) =>
                    chunk.toLowerCase() === searchTerm.toLowerCase() ? (
                      <mark key={j} className="bg-yellow-200 font-semibold">
                        {chunk}
                      </mark>
                    ) : (
                      chunk
                    )
                  )}
                </span>
              );
            }

            return <span key={i}>{part}</span>;
          })}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <Sidebar onNavigate={onNavigate} activePage="meeting-details" />

      <div className="ml-[260px]">
        <TopHeader onLogout={() => setShowLogoutModal(true)} />

        <div className="p-8">
          <div className="max-w-[1200px] mx-auto space-y-6">
            <button
              onClick={() => onNavigate && onNavigate('meetings')}
              className="flex items-center gap-2 text-[#6B7280] hover:text-[#4F46E5] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to Meetings</span>
            </button>

            <div className="flex items-start justify-between gap-6">
              <div>
                <h1 className="text-[34px] font-bold text-[#111827] mb-2">{meetingData.title || 'Untitled Meeting'}</h1>
                <p className="text-[16px] text-[#6B7280]">{meetingData.company_name || 'N/A'}</p>
              </div>
              <button onClick={handleDelete} className="text-[#EF4444] hover:bg-red-50 p-2 rounded-lg transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoCard
                icon={
                  <svg className="w-6 h-6 text-[#4F46E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
                iconBg="bg-[#EEF2FF]"
                iconColor="text-[#4F46E5]"
                label="Meeting Date"
                value={formatDate(meetingData.meeting_date || meetingData.created_at)}
              />
              <InfoCard
                icon={
                  <svg className="w-6 h-6 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                }
                iconBg="bg-[#F3E8FF]"
                iconColor="text-[#7C3AED]"
                label="Meeting Type"
                value={meetingData.meeting_type || 'N/A'}
              />
            </div>

            <div className="bg-white border border-[#EEF2F7] rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[20px] font-semibold text-[#111827]">Meeting Summary</h2>
                <button
                  onClick={handleCopySummary}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6F7FB] border border-[#EEF2F7] text-[#1F2937] text-sm hover:bg-[#EEF2FF] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy Summary
                </button>
              </div>
              <div className="space-y-4 text-[#374151] leading-7">
                {meetingData?.summary || meetingData?.ai_summary ? (
                  <p className="whitespace-pre-wrap">{meetingData.summary || meetingData.ai_summary}</p>
                ) : (
                  <p className="text-[#9CA3AF] italic">Summary is being generated or not available yet.</p>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#EEF2F7] rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <h2 className="text-[20px] font-semibold text-[#111827] mb-6">Key Moments</h2>
              <div className="space-y-3">
                {keyMoments.length > 0 ? (
                  keyMoments.map((moment, index) => (
                    <KeyMomentRow
                      key={moment.id || index}
                      number={String(index + 1)}
                      text={moment.moment_text || moment.text || moment.description || ''}
                      time={moment.timestamp_at || moment.time || moment.timestamp || 'N/A'}
                    />
                  ))
                ) : (
                  <p className="text-[#9CA3AF] italic text-center py-4">Key moments are being extracted or not available yet.</p>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#EEF2F7] rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <h2 className="text-[20px] font-semibold text-[#111827] mb-6">Action Items</h2>
              <div className="space-y-3">
                {actionItems.length > 0 ? (
                  actionItems.map((item, index) => (
                    <ActionItemRow
                      key={item.id || index}
                      title={typeof item === 'string' ? item : (item.action_text || item.title || item.task || item.description || 'No title')}
                      assignee={typeof item === 'string' ? 'Unassigned' : (item.assignee || item.assigned_to || 'Unassigned')}
                      dueDate={typeof item === 'string' ? 'No due date' : (item.due_date || item.dueDate || (item.deadline ? formatDate(item.deadline) : 'No due date'))}
                    />
                  ))
                ) : (
                  <p className="text-[#9CA3AF] italic text-center py-4">Action items are being generated or not available yet.</p>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#EEF2F7] rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[20px] font-semibold text-[#111827]">Full Transcript</h2>
                <div className="relative">
                  <svg className="w-5 h-5 text-[#9CA3AF] absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={transcriptSearch}
                    onChange={(e) => setTranscriptSearch(e.target.value)}
                    placeholder="Search in transcript..."
                    className="pl-11 pr-4 py-2.5 rounded-full border border-[#EEF2F7] bg-white text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent w-80"
                  />
                </div>
              </div>
              <div className="bg-[#F9FAFB] rounded-2xl p-5 max-h-[480px] overflow-y-auto">
                <div className="font-mono text-[13px] text-[#111827] leading-relaxed">
                  {transcript ? (
                    formatTranscript(transcript, transcriptSearch)
                  ) : (
                    <p className="text-[#9CA3AF] italic text-center py-8 font-sans">Transcript is being processed or not available yet.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}

export default MeetingDetails;

