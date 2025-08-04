'use client';

import { useEffect } from 'react';

const LotteryHeroSection = ({ darkMode, selectedLottery, resultData, isMobile }) => {
  const isDarkMode = Boolean(darkMode);

  const getTodayDate = () => {
    const today = new Date();
    const options = { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    };
    return today.toLocaleDateString('en-IN', options);
  };

  const getLotteryDisplayName = () => {
    if (resultData && resultData.lottery_name) {
      return resultData.lottery_name;
    }
    if (selectedLottery && selectedLottery.lottery_name) {
      return selectedLottery.lottery_name;
    }
    return 'Monsoon Bumper Lottery BR.104';
  };

  return (
    <section 
      className={`relative overflow-hidden border-b theme-transition ${
        isMobile ? 'py-6 px-5' : 'py-8 px-5'
      }`}
      style={{
        backgroundColor: isDarkMode ? '#121212' : '#FFF1F2',
        backgroundImage: isDarkMode 
          ? 'linear-gradient(135deg, #121212 0%, #1E1E1E 50%, #121212 100%)'
          : 'linear-gradient(135deg, #FFF1F2 0%, #FFE8E8 50%, #FFF8F8 100%)',
        borderBottomColor: isDarkMode ? '#424242' : '#E0E0E0'
      }}
    >
      <div className="max-w-6xl mx-auto relative z-10 text-center">
        {/* Main Hero Title */}
        <h1 
          className={`font-bold mb-4 leading-tight theme-transition ${
            isMobile 
              ? 'text-xl sm:text-2xl lg:text-3xl' 
              : 'text-2xl sm:text-3xl lg:text-4xl'
          }`}
          style={{
            backgroundImage: isDarkMode 
              ? 'linear-gradient(135deg, #FF6B6B, #FF8A80, #FFAB91)'
              : 'linear-gradient(135deg, #D32F2F, #FF5252, #FF7043)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.5px'
          }}
        >
          Official Kerala Lottery {getTodayDate()}
          {isMobile ? <br /> : ' '}
          {getLotteryDisplayName()} Result Today
        </h1>

        {/* Status badges - only show bumper badge if applicable */}
        {resultData && resultData.is_bumper && (
          <div className="flex justify-center items-center mb-5">
            <div 
              className="px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg border-2 border-white/20 animate-pulse-custom theme-transition text-white"
              style={{
                backgroundImage: isDarkMode 
                  ? 'linear-gradient(to right, #FF5252, #E53935)' 
                  : 'linear-gradient(to right, #D32F2F, #B71C1C)'
              }}
            >
              <span className="text-lg">🎉</span>
              BUMPER SPECIAL
            </div>
          </div>
        )}

        {/* Subtitle */}
        <p 
          className={`font-medium opacity-90 leading-relaxed theme-transition ${
            isMobile ? 'text-sm' : 'text-base lg:text-lg'
          }`}
          style={{
            color: isDarkMode ? '#BDBDBD' : '#666'
          }}
        >
          Kerala State Official Lottery Results • Updated Live • Verified Results
        </p>

        {/* Decorative line */}
        <div 
          className="w-24 h-0.5 mx-auto mt-5 rounded-full theme-transition"
          style={{
            backgroundImage: isDarkMode 
              ? 'linear-gradient(90deg, transparent, #FF5252, transparent)'
              : 'linear-gradient(90deg, transparent, #D32F2F, transparent)'
          }} 
        />
      </div>
    </section>
  );
};

export default LotteryHeroSection;