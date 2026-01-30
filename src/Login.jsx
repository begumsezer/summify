import React, { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (email === 'admin' && password === '1234') {
      setLoading(true);
      try {
        // Fetch user profile from Supabase (get first available user)
        console.log('🔍 Profiles tablosundan kullanıcı çekiliyor...');

        const { data, error, count } = await supabase
          .from('profiles')
          .select('*', { count: 'exact' });

        console.log('📊 Profiles query sonucu:', { data, error, count });

        if (error) {
          console.error('❌ Profile yükleme hatası:', error);
          console.error('❌ Error details:', error.message, error.details, error.hint);
          // Use demo user as fallback
          console.log('⚠️ Hata nedeniyle demo user kullanılıyor');
          onLogin({
            id: 'demo-user',
            full_name: 'Admin User',
            email: 'admin@summify.com',
            role: 'Administrator',
            avatar_url: null
          });
        } else if (!data || data.length === 0) {
          console.log('⚠️ Tabloda hiç kullanıcı yok, demo user kullanılıyor');
          onLogin({
            id: 'demo-user',
            full_name: 'Admin User',
            email: 'admin@summify.com',
            role: 'Administrator',
            avatar_url: null
          });
        } else {
          console.log('✅ User profile yüklendi:', data[0]);
          onLogin(data[0]); // İlk kullanıcıyı al
        }
      } catch (error) {
        console.error('❌ Beklenmeyen hata:', error);
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    } else {
      setError('Invalid email or password');
    }
  };

  const handleGuestLogin = () => {
    console.log('👤 Guest olarak giriş yapılıyor...');
    // Log in as guest with read-only access
    onLogin({
      id: 'guest-user',
      full_name: 'Guest User',
      email: 'guest@summify.com',
      role: 'Guest',
      avatar_url: null
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667EEA] via-[#6366F1] to-[#764BA2] grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] p-4 md:p-8 gap-6 lg:gap-12">
      {/* Left Marketing Panel */}
      <div className="flex flex-col text-white py-8 md:py-12 lg:py-20 px-6 md:px-12 lg:px-16 justify-between">
        <div className="mt-4 md:mt-8 lg:mt-16">
          {/* Logo at top */}
          <div className="flex items-center gap-2 md:gap-2.5 mb-6 md:mb-8">
            <svg className="w-12 h-12 md:w-14 md:h-14" viewBox="0 0 219 219" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              <h1 className="text-[28px] md:text-[32px] lg:text-[36px] font-bold leading-none">Summify</h1>
              <p className="text-[12px] md:text-[14px] opacity-70 mt-1">AI Meeting Intelligence</p>
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-[16px] md:text-[18px] lg:text-[20px] font-normal leading-relaxed mt-4 md:mt-6 lg:mt-8 mb-4 md:mb-5 lg:mb-6">
            Transform your meetings into actionable insights with AI-powered summaries
          </h2>

          {/* Feature cards */}
          <div className="space-y-3 md:space-y-3.5">
            <div className="bg-white/10 backdrop-blur-sm border border-white/12 rounded-[16px] md:rounded-[18px] p-3 md:p-4">
              <div className="flex items-start gap-3 md:gap-3.5">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg md:rounded-xl bg-white/12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[14px] md:text-[16px] mb-0.5">Lightning Fast Processing</h3>
                  <p className="text-white/70 text-[12px] md:text-[13px] leading-relaxed">Get instant AI-generated summaries in seconds</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/12 rounded-[16px] md:rounded-[18px] p-3 md:p-4">
              <div className="flex items-start gap-3 md:gap-3.5">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg md:rounded-xl bg-white/12 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[14px] md:text-[16px] mb-0.5">Actionable Insights</h3>
                  <p className="text-white/70 text-[12px] md:text-[13px] leading-relaxed">Extract key moments and action items automatically</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Login Card */}
      <div className="flex items-center justify-start lg:justify-start py-6 md:py-12 lg:py-20">
        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.18)] p-6 md:p-8 lg:p-10 w-full max-w-[480px]">
          <h2 className="text-[24px] md:text-[28px] lg:text-[30px] font-bold text-[#111827] mb-1.5">Welcome back</h2>
          <p className="text-[#6B7280] text-[14px] md:text-[15px] mb-5 md:mb-6 lg:mb-7">Sign in to your admin dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
            <div>
              <label className="block text-[#111827] font-medium text-[12px] md:text-[13px] mb-1.5">Email Address</label>
              <div className="relative">
                <svg className="absolute left-3 md:left-3.5 top-1/2 -translate-y-1/2 w-[16px] h-[16px] md:w-[18px] md:h-[18px] text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="admin@summify.com"
                  className={`w-full pl-9 md:pl-11 pr-4 h-[46px] md:h-[50px] rounded-lg md:rounded-xl border ${error ? 'border-[#EF4444]' : 'border-[#E5E7EB]'} focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all text-[#111827] text-[13px] md:text-[14px] placeholder-[#9CA3AF]`}
                />
              </div>
            </div>

            <div>
              <label className="block text-[#111827] font-medium text-[12px] md:text-[13px] mb-1.5">Password</label>
              <div className="relative">
                <svg className="absolute left-3 md:left-3.5 top-1/2 -translate-y-1/2 w-[16px] h-[16px] md:w-[18px] md:h-[18px] text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="••••••••"
                  className={`w-full pl-9 md:pl-11 pr-10 md:pr-11 h-[46px] md:h-[50px] rounded-lg md:rounded-xl border ${error ? 'border-[#EF4444]' : 'border-[#E5E7EB]'} focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all text-[#111827] text-[13px] md:text-[14px] placeholder-[#9CA3AF]`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 md:right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-1.5 md:gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-[14px] h-[14px] md:w-[15px] md:h-[15px] rounded border-[#E5E7EB] text-[#6366F1] focus:ring-[#6366F1]"
                />
                <span className="text-[#6B7280] text-[12px] md:text-[13px]">Remember me</span>
              </label>
              <button type="button" className="text-[#6366F1] text-[12px] md:text-[13px] hover:underline font-medium">
                Forgot password?
              </button>
            </div>

            {error && (
              <div className="text-[#EF4444] text-[12px] md:text-[13px] flex items-center gap-1.5 -mt-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-[48px] md:h-[52px] rounded-lg md:rounded-xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] text-white font-semibold text-[14px] md:text-[15px] flex items-center justify-center gap-2 md:gap-2.5 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/35 hover:from-[#4F46E5] hover:to-[#4338CA] transition-all mt-4 md:mt-5 lg:mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 md:w-5 md:h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-4 md:my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E5E7EB]"></div>
              </div>
              <div className="relative bg-white px-3 md:px-4">
                <span className="text-[#9CA3AF] text-[12px] md:text-[13px] font-medium">OR</span>
              </div>
            </div>

            {/* Guest Login Button */}
            <button
              type="button"
              onClick={handleGuestLogin}
              className="w-full h-[48px] md:h-[52px] rounded-lg md:rounded-xl border-2 border-[#E5E7EB] bg-white text-[#6B7280] font-semibold text-[14px] md:text-[15px] flex items-center justify-center gap-2 md:gap-2.5 hover:bg-[#F9FAFB] hover:border-[#D1D5DB] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Log in as a guest
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

