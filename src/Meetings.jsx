import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

const Sidebar = ({ onNavigate, activePage = 'meetings' }) => {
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

const TopHeader = ({ onLogout, currentUser }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const getInitials = (name) => {
    if (!name) return 'AD';
    const words = name.trim().split(' ');
    if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  };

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
            {getInitials(currentUser?.full_name)}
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

const StatusChip = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${active
        ? 'bg-[#6366F1] text-white'
        : 'bg-[#F6F7FB] text-[#6B7280] hover:bg-[#EEF2F7]'
        }`}
    >
      {label}
    </button>
  );
};

const StatusBadge = ({ status }) => {
  const statusLower = status?.toLowerCase();

  if (statusLower === 'completed') {
    return (
      <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[13px] bg-[#ECFDF5] text-[#10B981]">
        Completed
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] bg-[#EEF2FF] text-[#6366F1]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]"></span>
      Processing
    </span>
  );
};

const MeetingsTable = ({ meetings, loading, currentPage, totalPages, totalMeetings, onPrevious, onNext, onPageClick, onMeetingClick, onDeleteMeeting }) => {
  const startIndex = (currentPage - 1) * 5 + 1;
  const endIndex = Math.min(startIndex + meetings.length - 1, totalMeetings);

  return (
    <div className="bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#EEF2F7]">
              <th className="text-left py-4 px-6 text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Meeting Name</th>
              <th className="text-left py-4 px-6 text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Company</th>
              <th className="text-left py-4 px-6 text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Date</th>
              <th className="text-left py-4 px-6 text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Transcript</th>
              <th className="text-left py-4 px-6 text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Status</th>
              <th className="text-left py-4 px-6 text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="py-12 text-center">
                  <div className="flex items-center justify-center gap-2 text-[#6B7280]">
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Loading meetings...
                  </div>
                </td>
              </tr>
            ) : meetings.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-[#6B7280]">
                  No meetings found. Create your first meeting!
                </td>
              </tr>
            ) : (
              meetings.map((meeting) => (
                <tr
                  key={meeting.id}
                  className="border-b border-[#EEF2F7] hover:bg-[#F3F4F6] transition-colors"
                >
                  <td
                    onClick={() => meeting.status?.toLowerCase() === 'completed' && onMeetingClick && onMeetingClick(meeting)}
                    className={`py-5 px-6 text-[#1F2937] font-medium ${meeting.status?.toLowerCase() === 'completed' ? 'cursor-pointer' : ''}`}
                  >
                    {meeting.name}
                  </td>
                  <td
                    onClick={() => meeting.status?.toLowerCase() === 'completed' && onMeetingClick && onMeetingClick(meeting)}
                    className={`py-5 px-6 text-[#6B7280] ${meeting.status?.toLowerCase() === 'completed' ? 'cursor-pointer' : ''}`}
                  >
                    {meeting.company}
                  </td>
                  <td
                    onClick={() => meeting.status?.toLowerCase() === 'completed' && onMeetingClick && onMeetingClick(meeting)}
                    className={`py-5 px-6 ${meeting.status?.toLowerCase() === 'completed' ? 'cursor-pointer' : ''}`}
                  >
                    <div className="text-[#1F2937]">{meeting.date}</div>
                    <div className="text-sm text-[#9CA3AF]">{meeting.time}</div>
                  </td>
                  <td
                    onClick={() => meeting.status?.toLowerCase() === 'completed' && onMeetingClick && onMeetingClick(meeting)}
                    className={`py-5 px-6 ${meeting.status?.toLowerCase() === 'completed' ? 'cursor-pointer' : ''}`}
                  >
                    <div className="flex items-center gap-2 text-[#10B981]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Uploaded</span>
                    </div>
                  </td>
                  <td
                    onClick={() => meeting.status?.toLowerCase() === 'completed' && onMeetingClick && onMeetingClick(meeting)}
                    className={`py-5 px-6 ${meeting.status?.toLowerCase() === 'completed' ? 'cursor-pointer' : ''}`}
                  >
                    <StatusBadge status={meeting.status} />
                  </td>
                  <td className="py-5 px-6">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteMeeting && onDeleteMeeting(meeting);
                      }}
                      className="text-[#EF4444] hover:text-[#DC2626] hover:bg-red-50 p-2 rounded-lg transition-colors"
                      title="Delete meeting"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-6 py-4 border-t border-[#EEF2F7]">
        <p className="text-sm text-[#6B7280]">Showing {startIndex}-{endIndex} of {totalMeetings} meetings</p>
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevious}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-full border border-[#EEF2F7] text-sm transition-colors ${currentPage === 1
              ? 'text-[#9CA3AF] cursor-not-allowed'
              : 'text-[#6B7280] hover:bg-[#F6F7FB] cursor-pointer'
              }`}
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => onPageClick(i + 1)}
              className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${currentPage === i + 1
                ? 'bg-[#6366F1] text-white'
                : 'border border-[#EEF2F7] text-[#6B7280] hover:bg-[#F6F7FB]'
                }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={onNext}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-full border border-[#EEF2F7] text-sm transition-colors ${currentPage === totalPages
              ? 'text-[#9CA3AF] cursor-not-allowed'
              : 'text-[#6B7280] hover:bg-[#F6F7FB] cursor-pointer'
              }`}
          >
            Next
          </button>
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

function Meetings({ onNavigate, onMeetingClick, onLogout, currentUser }) {
  const [allMeetings, setAllMeetings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedCompany, setSelectedCompany] = React.useState('all');
  const [sortOrder, setSortOrder] = React.useState('newest');
  const [selectedStatus, setSelectedStatus] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [showLogoutModal, setShowLogoutModal] = React.useState(false);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchMeetings();

    const channel = supabase
      .channel('meetings-all-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'meetings'
        },
        (payload) => {
          console.log('🔄 Meetings değişikliği:', payload);
          if (payload.eventType === 'INSERT') {
            fetchMeetings();
          } else if (payload.eventType === 'UPDATE') {
            fetchMeetings();
          } else if (payload.eventType === 'DELETE') {
            fetchMeetings();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchMeetings = async () => {
    try {
      const { data, error } = await supabase
        .from('meetings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Meetings yükleme hatası:', error);
      } else {
        console.log('✅ Meetings yüklendi:', data);
        setAllMeetings(data.map(formatMeeting));
      }
    } catch (error) {
      console.error('❌ Beklenmeyen hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatMeeting = (meeting) => {
    const date = new Date(meeting.meeting_date || meeting.created_at);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('⚠️ Invalid date for meeting:', meeting.id, meeting.meeting_date);
      return {
        id: meeting.id,
        name: meeting.title,
        company: meeting.company_name || 'N/A',
        date: 'Invalid Date',
        time: '--:--',
        status: meeting.status,
        dateSort: new Date(0).toISOString(), // Epoch as fallback
        rawData: meeting
      };
    }

    return {
      id: meeting.id,
      name: meeting.title,
      company: meeting.company_name || 'N/A',
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      status: meeting.status,
      dateSort: date.toISOString(),
      rawData: meeting
    };
  };

  const handleDeleteMeeting = async (meeting) => {
    if (!window.confirm(`Are you sure you want to delete "${meeting.name}"? This will permanently delete the meeting, audio file, and all related data.`)) {
      return;
    }

    try {
      // 1. Delete audio file from storage if exists
      if (meeting.rawData?.audio_url) {
        const urlParts = meeting.rawData.audio_url.split('/');
        const fileName = urlParts[urlParts.length - 1];

        const { error: storageError } = await supabase.storage
          .from('meeting-audios')
          .remove([fileName]);

        if (storageError) {
          console.error('❌ Audio dosyası silme hatası:', storageError);
        } else {
          console.log('✅ Audio dosyası silindi');
        }
      }

      // 2. Delete key moments
      const { error: momentsError } = await supabase
        .from('key_moments')
        .delete()
        .eq('meeting_id', meeting.id);

      if (momentsError) {
        console.error('❌ Key moments silme hatası:', momentsError);
      } else {
        console.log('✅ Key moments silindi');
      }

      // 3. Delete action items
      const { error: actionsError } = await supabase
        .from('action_items')
        .delete()
        .eq('meeting_id', meeting.id);

      if (actionsError) {
        console.error('❌ Action items silme hatası:', actionsError);
      } else {
        console.log('✅ Action items silindi');
      }

      // 4. Finally delete the meeting
      const { error: meetingError } = await supabase
        .from('meetings')
        .delete()
        .eq('id', meeting.id);

      if (meetingError) {
        console.error('❌ Meeting silme hatası:', meetingError);
        alert('Failed to delete meeting');
      } else {
        console.log('✅ Meeting ve tüm ilişkili veriler silindi');
        // Realtime will handle the UI update automatically
      }
    } catch (error) {
      console.error('❌ Beklenmeyen delete hatası:', error);
      alert('An error occurred while deleting the meeting');
    }
  };

  const uniqueCompanies = [...new Set(allMeetings.map(m => m.company))].sort();

  let filteredMeetings = allMeetings;

  if (searchQuery) {
    filteredMeetings = filteredMeetings.filter(m =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.company.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (selectedCompany !== 'all') {
    filteredMeetings = filteredMeetings.filter(m => m.company === selectedCompany);
  }

  if (selectedStatus !== 'all') {
    filteredMeetings = filteredMeetings.filter(m => m.status?.toLowerCase() === selectedStatus.toLowerCase());
  }

  const sortedMeetings = [...filteredMeetings].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.dateSort) - new Date(a.dateSort);
    } else {
      return new Date(a.dateSort) - new Date(b.dateSort);
    }
  });

  const totalPages = Math.ceil(sortedMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedMeetings = sortedMeetings.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCompany, selectedStatus]);

  const handleLogout = () => {
    setShowLogoutModal(false);
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <Sidebar onNavigate={onNavigate} activePage="meetings" />

      <div className="ml-[260px]">
        <TopHeader onLogout={() => setShowLogoutModal(true)} currentUser={currentUser} />

        <div className="p-8">
          <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
            <div>
              <h2 className="text-[22px] font-semibold text-[#1F2937] mb-1">Meetings</h2>
              <p className="text-sm text-[#6B7280]">All uploaded meetings and summaries</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <svg className="w-5 h-5 text-[#9CA3AF] absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search meetings or companies..."
                  className="pl-11 pr-4 py-2.5 rounded-full border border-[#EEF2F7] bg-white text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent w-72"
                />
              </div>

              <button
                onClick={() => onNavigate && onNavigate('new-meeting')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6366F1] text-white text-sm font-medium shadow-[0_10px_25px_rgba(0,0,0,0.05)] hover:bg-[#4F46E5] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Meeting
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-4 mb-6">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="text-sm text-[#6B7280]">Status:</span>
                <div className="flex items-center gap-2">
                  <StatusChip label="All" active={selectedStatus === 'all'} onClick={() => setSelectedStatus('all')} />
                  <StatusChip label="Processing" active={selectedStatus === 'processing'} onClick={() => setSelectedStatus('processing')} />
                  <StatusChip label="Completed" active={selectedStatus === 'completed'} onClick={() => setSelectedStatus('completed')} />
                </div>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <select
                  value={selectedCompany}
                  onChange={(e) => setSelectedCompany(e.target.value)}
                  className="px-4 py-2 rounded-full border border-[#EEF2F7] bg-white text-sm text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent cursor-pointer"
                >
                  <option value="all">All Companies</option>
                  {uniqueCompanies.map(company => (
                    <option key={company} value={company}>{company}</option>
                  ))}
                </select>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="px-4 py-2 rounded-full border border-[#EEF2F7] bg-white text-sm text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent cursor-pointer"
                >
                  <option value="newest">Sort: Date (newest first)</option>
                  <option value="oldest">Sort: Date (oldest first)</option>
                </select>
              </div>
            </div>
          </div>

          <MeetingsTable
            meetings={paginatedMeetings}
            loading={loading}
            currentPage={currentPage}
            totalPages={totalPages}
            totalMeetings={sortedMeetings.length}
            onPrevious={handlePreviousPage}
            onNext={handleNextPage}
            onPageClick={setCurrentPage}
            onMeetingClick={onMeetingClick}
            onDeleteMeeting={handleDeleteMeeting}
          />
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

export default Meetings;

