import React, { useContext, useState } from 'react';
import { FiCalendar, FiRefreshCw, FiSearch } from 'react-icons/fi';
import { FaBuilding } from 'react-icons/fa6';
import { searchStockSymbol } from '../services/searchStockSymbol';
import { ingestDataService } from '../services/ingestData';
import { TimeFrameContext } from '../context/timeFrameContext';

const DataInputCard = ({ showToast }) => {
  const [company, setCompany] = useState('');
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedQuarter, setSelectedQuarter] = useState('Q1');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [loading , setLoading] = useState(false);
  const timeFrameContext = useContext(TimeFrameContext);

  const handleSearch = async () => {
    if (!company.trim()) return;
    
    setIsSearching(true);
    setShowResults(true);
    try {
      const results = await searchStockSymbol(company);
      setSearchResults(results.body);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectStock = (symbol) => {
    setCompany(symbol);
    setShowResults(false);
  };

  const handleDataIngestion = async (ticker, year, quarter) => {
    console.log('Ingesting data for:', ticker, year, quarter);
    timeFrameContext.setSelectedTicker(ticker);
    timeFrameContext.setSelectedYear(year);
    timeFrameContext.setSelectedQuarter(quarter)
    setLoading(true);
    try{
      const respone = await ingestDataService(ticker, year, parseInt(quarter.replace('Q', '')));
      console.log('Data ingestion response:', respone);
      showToast(respone.message);
    }catch(error){
      console.error('Data ingestion failed:', error);
      showToast('Data ingestion failed');
    }finally{
      setLoading(false);
    }
  };

  const years = ['2026', '2025', '2024'];
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

  return (
    <div className="data-input-card">
      <div className="data-input-grid">
        <div className="input-section">
          <label className="section-label">
            <FaBuilding size={14} />
            SELECT COMPANY
          </label>
          <div className="search-input-with-button">
            <div className="search-input-wrapper">
              <FiSearch size={16} className="search-icon" />
              <input
                type="text"
                className="company-search-input"
                placeholder="Enter the name of the stock you want to analyze..."
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <button 
              className="search-stock-btn"
              onClick={handleSearch}
              disabled={isSearching || !company.trim()}
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </div>
          <p className="input-instruction">Type the company name or ticker symbol to begin your analysis</p>
          {showResults && (
            <div className="search-results">
              {isSearching ? (
                <div className="search-loading">Searching...</div>
              ) : searchResults.length > 0 ? (
                <ul className="results-list">
                  {searchResults.map((result, index) => (
                    <li 
                      key={index} 
                      className="result-item"
                      onClick={() => handleSelectStock(result.symbol || result.ticker || result.name)}
                    >
                      <span className="result-symbol">{result.description}  ({result.displaySymbol})</span>
                      {/* <span className="result-name">{result.name}</span> */}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="no-results">No results found</div>
              )}
            </div>
          )}
        </div>
        <div className="input-section">
          <label className="section-label">
            <FiCalendar size={14} />
            SELECT TIMEFRAME
          </label>
          <div className="timeframe-buttons">
            <div className="year-buttons">
              {years.map(year => (
                <button
                  key={year}
                  className={`time-btn year-btn ${selectedYear === year ? 'active' : ''}`}
                  onClick={() => setSelectedYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
            <div className="quarter-buttons">
              {quarters.map(quarter => (
                <button
                  key={quarter}
                  className={`time-btn quarter-btn ${selectedQuarter === quarter ? 'active' : ''}`}
                  onClick={() => setSelectedQuarter(quarter)}
                >
                  {quarter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <button className="inject-vectorize-btn" onClick={() => handleDataIngestion(company, selectedYear, selectedQuarter)}>
        {loading ? (
          <div className="loading-spinner"></div>
        ) : (
          <FiRefreshCw size={18} />
        )}
        Inject & Vectorize Data
      </button>
      <div className="status-message">
        <span className="status-dot"></span>
        <span className="status-text">Parsing financial statements...</span>
      </div>
    </div>
  );
};

export default DataInputCard;
