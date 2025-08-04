'use client';

const Footer = ({ darkMode, isMobile }) => {
  return (
    // Update footer background:
    <footer className="border-t mt-10 py-10 px-5 theme-transition"
        style={{
          backgroundColor: darkMode ? '#0D1117' : '#F8F9FA',  // Exact match from your original
          borderTopColor: darkMode ? '#424242' : '#E0E0E0'
        }}>
      <div className="max-w-6xl mx-auto">
        {/* Top Grid Section */}
        <div
          className={`grid gap-8 mb-8 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {/* Section 1: Kerala Lottery Results */}
          <div>
            <h3
              className={`text-lg mb-4 font-bold ${
                darkMode ? 'text-red-400' : 'text-red-600'
              }`}
            >
              Kerala Lottery Results
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Get the latest Kerala State Lottery results instantly. Check
              winning numbers for all Kerala lotteries including daily draws
              and bumper lotteries. Official Kerala Lottery results published
              by the Government of Kerala.
            </p>
          </div>

          {/* Section 2: Popular Lotteries */}
          <div>
            <h3
              className={`text-lg mb-4 font-bold ${
                darkMode ? 'text-red-400' : 'text-red-600'
              }`}
            >
              Popular Lotteries
            </h3>
            <div
              className={`text-sm space-y-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              <div>Win Win Lottery</div>
              <div>Sthree Sakthi Lottery</div>
              <div>Akshaya Lottery</div>
              <div>Karunya Plus Lottery</div>
              <div>Nirmal Lottery</div>
              <div>Karunya Lottery</div>
              <div>Pournami Lottery</div>
            </div>
          </div>

          {/* Section 3: Bumper Lotteries */}
          <div>
            <h3
              className={`text-lg mb-4 font-bold ${
                darkMode ? 'text-red-400' : 'text-red-600'
              }`}
            >
              Bumper Lotteries
            </h3>
            <div
              className={`text-sm space-y-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              <div>Onam Bumper</div>
              <div>Christmas New Year Bumper</div>
              <div>Vishu Bumper</div>
              <div>Thiruvonam Bumper</div>
              <div>Pooja Bumper</div>
              <div>Summer Bumper</div>
            </div>
          </div>
        </div>

        {/* SEO Keyword Block */}
        <div
          className={`p-5 rounded-lg mb-5 border transition-colors duration-300 ${
            darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
          }`}
        >
          <h4
            className={`text-base mb-3 font-bold ${
              darkMode ? 'text-red-400' : 'text-red-600'
            }`}
          >
            Kerala Lottery Information
          </h4>
          <div
            className={`text-xs leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            Kerala Lottery Results Today Live | Kerala State Lottery Results |
            Daily Lottery Results | Lottery Draw Time | Prize Money Structure |
            Winning Numbers Check | Kerala Government Lottery | Official
            Lottery Results | First Prize Second Prize Third Prize |
            Consolation Prize | Agent Commission | Lottery Ticket Price | Draw
            Schedule | Result Publication | Prize Claim Process | Lucky Numbers
            | Lottery Winners | Today Result | Live Draw | Online Result Check
            | Mobile App | Fast Results
          </div>
        </div>

        {/* Links */}
        <div
          className={`text-center pt-5 border-t mb-4 ${
            darkMode ? 'border-gray-600' : 'border-gray-200'
          }`}
        >
          <div className="flex justify-center gap-5 flex-wrap mb-4">
            <a
              href="https://lotto-app-f3440.web.app/privacy-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm font-medium hover:underline transition-colors ${
                darkMode
                  ? 'text-red-400 hover:text-red-300'
                  : 'text-red-600 hover:text-red-700'
              }`}
            >
              Privacy Policy
            </a>
            <span className={`${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>|</span>
            <a
              href="https://lotto-app-f3440.web.app/terms-conditions.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm font-medium hover:underline transition-colors ${
                darkMode
                  ? 'text-red-400 hover:text-red-300'
                  : 'text-red-600 hover:text-red-700'
              }`}
            >
              Terms & Conditions
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`text-center text-sm ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          <p className="m-0">
            © 2025 LOTTO - Kerala Lottery Results. All results are for
            informational purposes only. Please verify with official Kerala
            State Lottery Department.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
