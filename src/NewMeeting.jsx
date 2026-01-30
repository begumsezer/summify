import React, { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

const Sidebar = ({ onNavigate, activePage = 'new-meeting' }) => {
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

const TextInput = ({ label, required, placeholder, icon, value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[#1F2937] font-medium text-sm">
        {label} {required && <span className="text-[#EF4444]">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF]">
            {icon}
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full h-12 ${icon ? 'pl-11' : 'pl-4'} pr-4 rounded-full border border-[#EEF2F7] text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all`}
        />
      </div>
    </div>
  );
};

const ToggleRow = ({ title, description, checked, onChange }) => {
  return (
    <div className="flex items-start justify-between py-4">
      <div className="flex-1">
        <h4 className="text-[#111827] font-semibold mb-1">{title}</h4>
        <p className="text-[#6B7280] text-sm">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-[#6366F1]' : 'bg-[#E5E7EB]'
          }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'
            }`}
        />
      </button>
    </div>
  );
};

const SegmentedControl = ({ options, selected, onChange }) => {
  return (
    <div className="inline-flex bg-white border border-[#EEF2F7] rounded-full p-1">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${selected === option
            ? 'bg-[#6366F1] text-white'
            : 'bg-white text-[#1F2937] hover:bg-[#F6F7FB]'
            }`}
        >
          {option}
        </button>
      ))}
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

function NewMeeting({ onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = React.useState('upload');
  const [meetingTitle, setMeetingTitle] = React.useState('');
  const [companyName, setCompanyName] = React.useState('');
  const [meetingDate, setMeetingDate] = React.useState('');
  const [meetingType, setMeetingType] = React.useState('');
  const [generateSummary, setGenerateSummary] = React.useState(true);
  const [extractKeyMoments, setExtractKeyMoments] = React.useState(true);
  const [generateActionItems, setGenerateActionItems] = React.useState(true);
  const [advancedOpen, setAdvancedOpen] = React.useState(false);
  const [summaryLength, setSummaryLength] = React.useState('Medium');
  const [pastedText, setPastedText] = React.useState('');
  const [uploadedFile, setUploadedFile] = React.useState(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [showLogoutModal, setShowLogoutModal] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState('');
  const fileInputRef = React.useRef(null);

  const handleFileSelect = (file) => {
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const handleDropzoneClick = () => {
    fileInputRef.current?.click();
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    if (onLogout) {
      onLogout();
    }
  };

  // Form validation - check if form is valid
  const isFormValid = () => {
    // Check meeting title
    if (!meetingTitle || !meetingTitle.trim()) {
      console.log('❌ Form invalid: No meeting title');
      return false;
    }

    // Check meeting date exists
    if (!meetingDate || meetingDate === '') {
      console.log('❌ Form invalid: No meeting date');
      return false;
    }

    // Check if date is valid (not "Invalid Date")
    const dateObj = new Date(meetingDate);
    if (isNaN(dateObj.getTime())) {
      console.log('❌ Form invalid: Invalid date', meetingDate);
      return false;
    }

    // Check file uploaded
    if (!uploadedFile) {
      console.log('❌ Form invalid: No file uploaded');
      return false;
    }

    console.log('✅ Form is valid!');
    return true;
  };

  const handleSubmit = async () => {
    console.log('🚀 handleSubmit başladı...');
    setSubmitError('');
    setIsSubmitting(true);

    try {
      // Validation: Required fields
      if (!meetingTitle.trim()) {
        setSubmitError('Please enter a meeting title');
        setIsSubmitting(false);
        return;
      }

      if (!meetingDate) {
        setSubmitError('Please select a meeting date');
        setIsSubmitting(false);
        return;
      }

      // Validation: Valid date
      const dateObj = new Date(meetingDate);
      if (isNaN(dateObj.getTime())) {
        setSubmitError('Invalid date selected. Please choose a valid date.');
        setIsSubmitting(false);
        return;
      }

      if (!uploadedFile) {
        setSubmitError('Please upload an audio file');
        setIsSubmitting(false);
        return;
      }

      console.log('📝 Form Verileri:', {
        meetingTitle,
        meetingDate,
        uploadedFile: uploadedFile ? uploadedFile.name : 'Yok'
      });

      if (!meetingTitle) {
        console.error('❌ HATA: Meeting title boş!');
        setSubmitError('Lütfen toplantı adını girin');
        setIsSubmitting(false);
        return;
      }

      let audioUrl = null;

      if (uploadedFile) {
        console.log('📤 Dosya yükleme başlıyor...');

        const fileExt = uploadedFile.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `audio/${fileName}`;

        console.log('📁 Yükleme yolu:', filePath);

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('meeting-audios')
          .upload(filePath, uploadedFile);

        if (uploadError) {
          console.error('❌ DOSYA YÜKLEME HATASI:', uploadError);
          setSubmitError(`Dosya yükleme hatası: ${uploadError.message}`);
          setIsSubmitting(false);
          return;
        }

        console.log('✅ Dosya başarıyla yüklendi:', uploadData);

        const { data: urlData } = supabase.storage
          .from('meeting-audios')
          .getPublicUrl(filePath);

        audioUrl = urlData.publicUrl;
        console.log('🔗 Public URL:', audioUrl);
      }

      console.log('💾 Veritabanına kaydetme başlıyor...');

      const { data, error } = await supabase
        .from('meetings')
        .insert([
          {
            title: meetingTitle,
            company_name: companyName,
            meeting_date: meetingDate,
            meeting_type: meetingType,
            audio_url: audioUrl,
            generate_summary: generateSummary,
            extract_moments: extractKeyMoments,
            generate_actions: generateActionItems,
            summary_length: summaryLength
          }
        ])
        .select();

      if (error) {
        console.error('❌ VERİTABANI HATASI:', error);
        setSubmitError(`Veritabanı hatası: ${error.message}`);
        setIsSubmitting(false);
        return;
      }

      console.log('✅ Veri başarıyla kaydedildi:', data);

      const meetingData = {
        title: meetingTitle,
        company: companyName,
        date: meetingDate
      };

      console.log('🎉 İşlem tamamlandı! Processing sayfasına yönlendiriliyor...');
      onNavigate('processing', meetingData);
    } catch (error) {
      console.error('❌ BEKLENMEYEN HATA:', error);
      setSubmitError(`Beklenmeyen hata: ${error.message}`);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB]">
      <Sidebar onNavigate={onNavigate} activePage="new-meeting" />

      <div className="ml-[260px]">
        <TopHeader onLogout={() => setShowLogoutModal(true)} />

        <div className="p-8">
          <div className="max-w-[1200px] mx-auto space-y-6">
            <div className="mb-8">
              <h1 className="text-[34px] font-bold text-[#111827] mb-2">New Meeting</h1>
              <p className="text-[#6B7280]">Create a meeting and generate an AI summary</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <h2 className="text-[20px] font-semibold text-[#111827] mb-6">Meeting Information</h2>

              <div className="space-y-5">
                <TextInput
                  label="Meeting Title"
                  required
                  placeholder="Weekly Sprint Review"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                />

                <TextInput
                  label="Company / Team Name"
                  required
                  placeholder="ABC Corp"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-[#1F2937] font-medium text-sm">
                      Meeting Date <span className="text-[#EF4444]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] pointer-events-none">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <input
                        type="date"
                        value={meetingDate}
                        onChange={(e) => {
                          const newDate = e.target.value;
                          console.log('📅 Date changed:', newDate, 'Valid:', !isNaN(new Date(newDate).getTime()));
                          setMeetingDate(newDate);
                        }}
                        className="w-full h-12 pl-11 pr-4 rounded-full border border-[#EEF2F7] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[#1F2937] font-medium text-sm">
                      Meeting Type <span className="text-[#9CA3AF] font-normal">(optional)</span>
                    </label>
                    <select
                      value={meetingType}
                      onChange={(e) => setMeetingType(e.target.value)}
                      className="w-full h-12 pl-4 pr-4 rounded-full border border-[#EEF2F7] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all appearance-none bg-white"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.25rem'
                      }}
                    >
                      <option value="">Select type...</option>
                      <option value="standup">Standup</option>
                      <option value="planning">Planning</option>
                      <option value="review">Review</option>
                      <option value="interview">Interview</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <h2 className="text-[20px] font-semibold text-[#111827] mb-6">Meeting Transcript</h2>

              <div className="flex gap-2 mb-6 bg-[#F6F7FB] p-1 rounded-full inline-flex">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'upload'
                    ? 'bg-white border border-[#EEF2F7] text-[#1F2937]'
                    : 'bg-transparent text-[#6B7280]'
                    }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Upload File
                </button>
                <button
                  onClick={() => setActiveTab('paste')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === 'paste'
                    ? 'bg-white border border-[#EEF2F7] text-[#1F2937]'
                    : 'bg-transparent text-[#6B7280]'
                    }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Paste Text
                </button>
              </div>

              {activeTab === 'upload' ? (
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.doc,.docx,.pdf,.mp3,.wav,.m4a,.ogg,.mp4,.webm"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                  <div
                    onClick={handleDropzoneClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl bg-white p-12 text-center cursor-pointer transition-colors ${isDragging ? 'border-[#6366F1] bg-[#EEF2FF]' : 'border-[#E0E7FF]'
                      }`}
                  >
                    {uploadedFile ? (
                      <div>
                        <svg className="w-16 h-16 mx-auto mb-4 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-[#1F2937] font-medium mb-1">{uploadedFile.name}</p>
                        <p className="text-[#6B7280] text-sm mb-2">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedFile(null);
                          }}
                          className="text-[#6366F1] text-sm hover:text-[#4F46E5] transition-colors"
                        >
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <>
                        <svg className="w-16 h-16 mx-auto mb-4 text-[#A5B4FC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                        </svg>
                        <p className="text-[#1F2937] font-medium mb-1">Drag & drop transcript file here</p>
                        <p className="text-[#6B7280] text-sm mb-4">or click to upload</p>
                        <div className="flex items-center justify-center gap-2 flex-wrap">
                          <span className="px-3 py-1 bg-[#EEF2FF] text-[#6366F1] text-xs rounded-full">TXT</span>
                          <span className="px-3 py-1 bg-[#EEF2FF] text-[#6366F1] text-xs rounded-full">DOCX</span>
                          <span className="px-3 py-1 bg-[#EEF2FF] text-[#6366F1] text-xs rounded-full">PDF</span>
                          <span className="px-3 py-1 bg-[#EEF2FF] text-[#6366F1] text-xs rounded-full">MP3</span>
                          <span className="px-3 py-1 bg-[#EEF2FF] text-[#6366F1] text-xs rounded-full">WAV</span>
                          <span className="px-3 py-1 bg-[#EEF2FF] text-[#6366F1] text-xs rounded-full">M4A</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste transcript text here..."
                  className="w-full h-64 p-4 rounded-2xl border border-[#EEF2F7] text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent resize-none"
                />
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <h2 className="text-[20px] font-semibold text-[#111827] mb-4">AI Summary Settings</h2>

              <div className="divide-y divide-[#EEF2F7]">
                <ToggleRow
                  title="Generate meeting summary"
                  description="Create a comprehensive summary of the meeting"
                  checked={generateSummary}
                  onChange={setGenerateSummary}
                />
                <ToggleRow
                  title="Extract key moments"
                  description="Identify and highlight important discussion points"
                  checked={extractKeyMoments}
                  onChange={setExtractKeyMoments}
                />
                <ToggleRow
                  title="Generate action items"
                  description="Extract tasks and next steps from the meeting"
                  checked={generateActionItems}
                  onChange={setGenerateActionItems}
                />
              </div>

              <div className="mt-6 pt-6 border-t border-[#EEF2F7]">
                <button
                  onClick={() => setAdvancedOpen(!advancedOpen)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-[#111827] font-semibold">Advanced Settings</span>
                  <svg
                    className={`w-5 h-5 text-[#6B7280] transition-transform ${advancedOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {advancedOpen && (
                  <div className="mt-4 p-5 bg-[#F6F7FB] rounded-2xl">
                    <label className="block text-[#1F2937] font-medium text-sm mb-3">Summary Length</label>
                    <SegmentedControl
                      options={['Short', 'Medium', 'Detailed']}
                      selected={summaryLength}
                      onChange={setSummaryLength}
                    />
                  </div>
                )}
              </div>
            </div>

            {submitError && (
              <div className="bg-[#FEF2F2] border border-[#FCA5A5] text-[#EF4444] px-4 py-3 rounded-2xl flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{submitError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-4 pt-4">
              <button
                onClick={() => onNavigate('meetings')}
                disabled={isSubmitting}
                className="px-6 h-12 rounded-full border border-[#EEF2F7] bg-white text-[#1F2937] font-medium hover:bg-[#F6F7FB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || !isFormValid()}
                className="flex items-center gap-2 px-6 h-12 rounded-full bg-[#6366F1] text-white font-medium shadow-[0_10px_25px_rgba(0,0,0,0.05)] hover:bg-[#4F46E5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Generate Summary
                  </>
                )}
              </button>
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

export default NewMeeting;

