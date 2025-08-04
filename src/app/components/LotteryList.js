'use client';

import { formatDate } from '@/lib/formatters';

const LotteryList = ({ lotteryResults, listLoading, selectedId, onItemClick, darkMode }) => {
  if (listLoading) {
    return (
      <div className="space-y-3">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="p-3 bg-gray-100 dark:bg-gray-600 rounded-lg animate-pulse">
            <div className="h-4 bg-gray-300 dark:bg-gray-500 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-500 rounded w-1/2 mb-1"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-500 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!lotteryResults.length) {
    return (
      <div className="text-center py-8">
        <p style={{ color: darkMode ? '#BDBDBD' : '#666' }}>
          No lottery results available
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Removed the "Recent Results" heading */}
      
      {lotteryResults.map((lottery) => (
        <div
          key={lottery.unique_id}
          onClick={() => onItemClick(lottery)}
          className={`p-3 rounded-lg cursor-pointer theme-transition border relative overflow-hidden group ${
            selectedId === lottery.unique_id
              ? 'text-white shadow-lg shadow-primary-500/30 border-transparent'
              : 'border-gray-600 hover:border-gray-500'
          }`}
          style={{
            backgroundColor: selectedId === lottery.unique_id 
              ? '#FF5252'  // Selected item background
              : darkMode 
              ? 'transparent' 
              : 'transparent',
            color: selectedId === lottery.unique_id 
              ? 'white' 
              : darkMode 
              ? '#E0E0E0' 
              : '#333',
            borderColor: selectedId === lottery.unique_id 
              ? 'transparent' 
              : darkMode 
              ? '#424242' 
              : '#E0E0E0'
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10">
            <h3 className="font-bold text-base mb-1">
              {lottery.lottery_name}
            </h3>
            <p className={`text-sm mb-1 ${
              selectedId === lottery.unique_id 
                ? 'text-white/80' 
                : darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {formatDate(lottery.date)}
            </p>
            <p className={`text-xs ${
              selectedId === lottery.unique_id 
                ? 'text-white/70' 
                : darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Draw: {lottery.draw_number}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LotteryList;