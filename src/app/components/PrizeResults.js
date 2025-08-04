'use client';

import { formatDate, formatCurrency, getPrizeLabel } from '@/lib/formatters';
import { useLotteryPdf } from '@/lib/lotteryPdfService';

const PrizeResults = ({ 
  selectedLottery, 
  resultData, 
  loading, 
  error, 
  darkMode, 
  isMobile, 
  onRetry 
}) => {
  const { downloadPdf, sharePdf } = useLotteryPdf();

  // Handle PDF download
  const handleDownloadPdf = async () => {
    if (!resultData) return;
    
    try {
      await downloadPdf(resultData);
    } catch (error) {
      console.error('Failed to download PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  if (!selectedLottery) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl mb-4"
            style={{ color: darkMode ? '#E0E0E0' : '#666' }}>
          Select a Lottery
        </h2>
        <p className="text-base"
           style={{ color: darkMode ? '#BDBDBD' : '#888' }}>
          {isMobile ? 'Tap the menu button to select a lottery' : 'Choose a lottery from the sidebar to view results'}
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center mt-10">
        <div className="loading-spinner mx-auto mb-4"></div>
        <div className="text-lg"
             style={{ color: darkMode ? '#FF5252' : '#D32F2F' }}>
          Loading result...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10">
        <div className="text-red-500 text-base mb-4">
          {error}
        </div>
        <button
          onClick={onRetry}
          className="rounded-lg px-5 py-2 text-white font-medium"
          style={{ backgroundColor: darkMode ? '#FF5252' : '#D32F2F' }}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!resultData) return null;

  return (
    <div>
      {/* Result Header */}
      <div className="p-5 rounded-xl mb-5 theme-transition"
           style={{ backgroundColor: darkMode ? '#1E1E1E' : 'white' }}>
        <h1 className="font-bold mb-2 transition-colors duration-300"
            style={{
              fontSize: isMobile ? '24px' : '28px',
              color: darkMode ? '#FF5252' : '#D32F2F',
              margin: '0 0 8px 0'
            }}>
          {resultData.lottery_name}
        </h1>
        
        <div className="text-base mb-1"
             style={{ color: darkMode ? '#BDBDBD' : '#666' }}>
          Draw Number: {resultData.draw_number}
        </div>
        <div className="text-base mb-4"
             style={{ color: darkMode ? '#BDBDBD' : '#666' }}>
          Date: {formatDate(resultData.date)}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-2 flex-wrap">
          {/* PDF Download Button */}
          <button
            onClick={handleDownloadPdf}
            className={`text-xs flex items-center gap-1 text-white font-bold rounded-md px-3 py-2 ${
              isMobile ? 'flex-1 justify-center' : 'flex-none'
            }`}
            style={{ backgroundColor: darkMode ? '#FF5252' : '#D32F2F' }}
          >
            📄 Download PDF
          </button>

          <button
            onClick={() => {/* Add download app logic here */}}
            className={`text-xs text-white font-bold rounded-md px-3 py-2 ${
              isMobile ? 'flex-1 justify-center' : 'flex-none'
            }`}
            style={{ backgroundColor: darkMode ? '#FF5252' : '#D32F2F' }}
          >
            Download App
          </button>
        </div>

        {resultData.is_bumper && (
          <div className="inline-block text-white px-3 py-1 rounded-full text-xs font-bold shadow-md"
               style={{ backgroundColor: darkMode ? '#FF5252' : '#D32F2F' }}>
            BUMPER
          </div>
        )}
      </div>

      {/* Prize Results */}
      <PrizeList prizes={resultData.prizes} darkMode={darkMode} isMobile={isMobile} />
    </div>
  );
};

const PrizeList = ({ prizes, darkMode, isMobile }) => {
  if (!prizes) return null;

  return (
    <div className="mt-5 space-y-4">
      {prizes.map((prize, index) => (
        <PrizeItem 
          key={index} 
          prize={prize} 
          darkMode={darkMode} 
          isMobile={isMobile} 
        />
      ))}
    </div>
  );
};

const PrizeItem = ({ prize, darkMode, isMobile }) => {
  return (
    <div className="rounded-xl mb-4 overflow-hidden theme-transition"
         style={{ backgroundColor: darkMode ? '#1E1E1E' : 'white' }}>
      {/* Prize Header */}
      <div className="text-white p-3 text-center"
           style={{ backgroundColor: '#FF5252' }}>
        <h3 className="m-0 text-lg font-bold">
          {getPrizeLabel(prize.prize_type)}
        </h3>
      </div>

      {/* Prize Amount */}
      <div className="p-3 text-center border-b transition-colors duration-300"
           style={{ 
             backgroundColor: darkMode ? '#2A2A2A' : '#F5F5F5',
             borderBottomColor: darkMode ? '#424242' : '#E0E0E0'
           }}>
        <span className="text-lg font-bold"
              style={{ color: darkMode ? '#E0E0E0' : '#333' }}>
          ₹{formatCurrency(prize.prize_amount)}/-
        </span>
      </div>
      
      {/* Ticket Numbers */}
      <div className="p-4">
        <TicketNumbers 
          prize={prize} 
          darkMode={darkMode} 
          isMobile={isMobile} 
        />
      </div>
    </div>
  );
};

const TicketNumbers = ({ prize, darkMode, isMobile }) => {
  if (prize.tickets) {
    return (
      <div className="space-y-3">
        {prize.tickets.map((ticket, ticketIndex) => (
          <div 
            key={ticketIndex} 
            className="p-4 rounded-lg border text-center theme-transition"
            style={{
              backgroundColor: darkMode ? '#2A2A2A' : '#F8F8F8',
              borderColor: darkMode ? '#424242' : '#E0E0E0',
              color: darkMode ? '#E0E0E0' : '#333'
            }}
          >
            <div className={`font-bold font-mono mb-2 ${
              isMobile ? 'text-xl' : 'text-lg'
            }`}>
              {ticket.ticket_number}
            </div>
            {ticket.location && (
              <div className="text-sm"
                   style={{ color: darkMode ? '#BDBDBD' : '#666' }}>
                📍 {ticket.location}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  const ticketNumbers = prize.ticket_numbers.split(' ').filter(t => t.trim());
  const hasMultipleTickets = ticketNumbers.length > 1;
  
  if (hasMultipleTickets) {
    const isSmallPrize = prize.prize_type && (
      prize.prize_type.includes('4th') || 
      prize.prize_type.includes('5th') || 
      prize.prize_type.includes('6th') || 
      prize.prize_type.includes('7th') || 
      prize.prize_type.includes('8th') || 
      prize.prize_type.includes('9th') || 
      prize.prize_type.includes('10th')
    ) && !prize.prize_type.includes('consolation');
    
    return (
      <div className={`grid gap-3 ${
        isSmallPrize ? 'grid-cols-3' : 'grid-cols-2'
      }`}>
        {ticketNumbers.map((ticket, ticketIndex) => (
          <div
            key={ticketIndex}
            className={`rounded-lg text-center font-bold font-mono border flex items-center justify-center transition-colors duration-300 ${
              isSmallPrize 
                ? (isMobile ? 'p-3 text-lg min-h-[40px]' : 'p-2 text-base min-h-[40px]')
                : (isMobile ? 'p-4 text-lg min-h-[50px]' : 'p-3 text-base min-h-[50px]')
            }`}
            style={{
              backgroundColor: darkMode ? '#2A2A2A' : '#F8F8F8',
              borderColor: darkMode ? '#424242' : '#E0E0E0',
              color: darkMode ? '#E0E0E0' : '#333'
            }}
          >
            {ticket}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`p-5 rounded-lg font-bold font-mono text-center border transition-colors duration-300 ${
      isMobile ? 'text-xl' : 'text-lg'
    }`}
    style={{
      backgroundColor: darkMode ? '#2A2A2A' : '#F8F8F8',
      borderColor: darkMode ? '#424242' : '#E0E0E0',
      color: darkMode ? '#E0E0E0' : '#333'
    }}>
      {prize.ticket_numbers}
    </div>
  );
};

export default PrizeResults;