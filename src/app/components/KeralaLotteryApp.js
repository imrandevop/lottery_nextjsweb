"use client";

import { useState, useEffect } from "react";
import Header from "./Header";
import LotteryList from "./LotteryList";
import PrizeResults from "./PrizeResults";
import Footer from "./Footer";
import DownloadPopup from "./DownloadPopup";
import LotteryHeroSection from "./LotteryHeroSection";
import { useResponsive } from "@/lib/utils";
import { fetchLotteryList, fetchLotteryResult } from "@/lib/lotteryAPI";
import { useLotteryPdf } from "@/lib/lotteryPdfService";

const KeralaLotteryApp = ({ initialData, userAgent }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);

  // Initialize with SSR data or defaults
  const [lotteryResults, setLotteryResults] = useState(
    initialData?.lotteryResults || []
  );
  const [selectedLottery, setSelectedLottery] = useState(
    initialData?.selectedLottery || null
  );
  const [resultData, setResultData] = useState(initialData?.resultData || null);
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(!initialData);
  const [error, setError] = useState("");

  const { isMobile } = useResponsive();
  const { downloadPdf, sharePdf } = useLotteryPdf();

  // Load lottery list if not provided by SSR
  useEffect(() => {
    if (!initialData) {
      loadLotteryList();
    }
  }, [initialData]);

  // Download popup timer
  useEffect(() => {
    const initialTimer = setTimeout(() => setShowDownloadPopup(true), 5000);
    const intervalTimer = setInterval(() => setShowDownloadPopup(true), 300000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  const loadLotteryList = async () => {
    setListLoading(true);
    setError("");

    try {
      const data = await fetchLotteryList();
      setLotteryResults(data.results);

      // Auto-select the latest lottery result if none selected
      if (data.results.length > 0 && !selectedLottery) {
        const latestLottery = data.results[0];
        setSelectedLottery(latestLottery);
        await loadLotteryResult(latestLottery.unique_id);
      }
    } catch (err) {
      console.error("Error fetching lottery list:", err);
      setError(
        "Unable to connect to lottery server. Please check if your API is running."
      );
    } finally {
      setListLoading(false);
    }
  };

  const loadLotteryResult = async (uniqueId) => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchLotteryResult(uniqueId);
      setResultData(data.result);
    } catch (err) {
      console.error("Error fetching lottery result:", err);
      setError("Failed to load lottery result. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLotterySelect = (lottery) => {
    setSelectedLottery(lottery);
    loadLotteryResult(lottery.unique_id);
  };

  const handleMobileMenuToggle = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleLotteryItemClick = (lottery) => {
    handleLotterySelect(lottery);
    setMobileMenuOpen(false);
  };

  // Show connection error if can't load initial data
  if (error && !lotteryResults.length && !listLoading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-2.5 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center max-w-md">
          <div className="text-red-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Unable to Connect to Server
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{error}</p>
          <button
            onClick={() => {
              setError("");
              loadLotteryList();
            }}
            className="btn-primary"
          >
            Try Again
          </button>
          <div className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <p>Expected API URL:</p>
            <p>http://localhost:8000/api</p>
            <p>or https://sea-lion-app-begbw.ondigitalocean.app/api</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen theme-transition p-2.5 font-sans`}
      style={{ backgroundColor: darkMode ? "#0A0A0A" : "#E8E8E8" }}
    >
      {" "}
      {/* Exact match */}
      <div
        className={`min-h-[calc(100vh-20px)] rounded-xl overflow-hidden theme-transition`}        style={{
          backgroundColor: darkMode ? "#121212" : "#FFF1F2", // Exact match
          color: darkMode ? "#E0E0E0" : "#333", // Exact match
        }}
      >
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isMobile={isMobile}
          mobileMenuOpen={mobileMenuOpen}
          onMenuToggle={handleMobileMenuToggle}
        />

        <LotteryHeroSection
          darkMode={darkMode}
          selectedLottery={selectedLottery}
          resultData={resultData}
          isMobile={isMobile}
        />

        <div className="max-w-6xl mx-auto flex min-h-[calc(100vh-100px)]">
          {/* Desktop Sidebar */}
          {!isMobile && (
            <aside
              className={`w-80 mt-5 mx-2.5 rounded-lg overflow-y-auto h-fit theme-transition`}
              style={{ backgroundColor: darkMode ? "#1E1E1E" : "white" }}
            >
              <div className="p-5">
                <LotteryList
                  lotteryResults={lotteryResults}
                  listLoading={listLoading}
                  selectedId={selectedLottery?.unique_id}
                  onItemClick={handleLotteryItemClick}
                  darkMode={darkMode}
                />
              </div>
            </aside>
          )}

          {/* Mobile Menu Overlay */}
          {isMobile && mobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div
                className="w-80 h-full p-5 overflow-y-auto animate-slide-in-left"
                style={{ backgroundColor: darkMode ? "#1E1E1E" : "white" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-5 pb-4 border-b border-gray-200 dark:border-gray-600">
                  <h2
                    className={`text-lg font-bold ${
                      darkMode ? "text-red-400" : "text-red-600"
                    }`}
                  >
                    Results
                  </h2>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className={`p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors ${
                      darkMode ? "text-gray-100" : "text-gray-800"
                    }`}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                <LotteryList
                  lotteryResults={lotteryResults}
                  listLoading={listLoading}
                  selectedId={selectedLottery?.unique_id}
                  onItemClick={handleLotteryItemClick}
                  darkMode={darkMode}
                />
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 p-5 pt-5 overflow-auto">
            <PrizeResults
              selectedLottery={selectedLottery}
              resultData={resultData}
              loading={loading}
              error={error}
              darkMode={darkMode}
              isMobile={isMobile}
              onRetry={() => handleLotterySelect(selectedLottery)}
            />
          </main>
        </div>

        <Footer darkMode={darkMode} isMobile={isMobile} />

        <DownloadPopup
          show={showDownloadPopup}
          onClose={() => setShowDownloadPopup(false)}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
};

export default KeralaLotteryApp;
