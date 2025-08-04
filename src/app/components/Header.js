'use client';

const Header = ({ darkMode, setDarkMode, isMobile, mobileMenuOpen, onMenuToggle }) => {
  return (
    <header className={`sticky top-0 z-50 border-b theme-transition ${
      darkMode 
        ? 'border-gray-600'  
        : 'border-gray-200'  
    }`}
    style={{
      backgroundColor: darkMode ? '#121212' : '#FFF1F2'
    }}>
      <div className="max-w-6xl mx-auto px-5 py-4">
        <nav className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            {isMobile && (
              <button
                onClick={onMenuToggle}
                className="p-2 rounded-lg theme-transition mr-4"
                style={{
                  background: 'none',
                  border: 'none',
                  color: darkMode ? '#E0E0E0' : '#333',
                  fontSize: '24px',
                  cursor: 'pointer'
                }}
                aria-label="Toggle menu"
              >
                ☰
              </button>
            )}
            
            <h1 className="font-bold theme-transition"
                style={{
                  color: darkMode ? '#FF5252' : '#D32F2F',
                  margin: '0',
                  fontSize: isMobile ? '18px' : '22px'
                }}>
              LOTTO
            </h1>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white text-xs theme-transition"
            style={{
              backgroundColor: darkMode ? '#FF5252' : '#D32F2F',
              border: 'none',
              borderRadius: '16px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;