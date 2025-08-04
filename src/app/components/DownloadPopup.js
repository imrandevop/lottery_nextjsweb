'use client';

const DownloadPopup = ({ show, onClose, darkMode }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-[1000] animate-fade-in"
         style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="p-8 rounded-xl text-center max-w-sm mx-5 shadow-2xl animate-scale-in theme-transition"
           style={{ backgroundColor: darkMode ? '#1E1E1E' : 'white' }}>
        <h3 className="mb-4 text-xl font-bold"
            style={{ color: darkMode ? '#FF5252' : '#D32F2F' }}>
          Get Our App!
        </h3>
        <p className="mb-5 text-base"
           style={{ color: darkMode ? '#E0E0E0' : '#333' }}>
          Download our app for faster results and notifications
        </p>
        <div className="flex gap-3 justify-center flex-col sm:flex-row">
          <button
            onClick={() => {/* Add download app logic here */}}
            className="px-5 py-3 text-sm font-bold rounded-lg text-white"
            style={{ backgroundColor: darkMode ? '#FF5252' : '#D32F2F' }}
          >
            Download App
          </button>
          <button
            onClick={onClose}
            className="px-5 py-3 text-sm border rounded-lg transition-colors"
            style={{
              backgroundColor: 'transparent',
              color: darkMode ? '#BDBDBD' : '#666',
              borderColor: darkMode ? '#424242' : '#E0E0E0'
            }}
          >
            Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadPopup;