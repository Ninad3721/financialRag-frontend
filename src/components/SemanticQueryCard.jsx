import React, { useContext, useState } from 'react';
import { FaLightbulb } from 'react-icons/fa6';
import { queryLlmService } from '../services/queryLlm';
import { TimeFrameContext } from '../context/timeFrameContext';
import ReactMarkdown from 'react-markdown';

const SemanticQueryCard = ({ticker, year}) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const timeFrameContext = useContext(TimeFrameContext)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setResponse(null);
    
    try {
      const result = await queryLlmService(query, timeFrameContext.selectedTicker, timeFrameContext.selectedYear);
      setResponse(result.body );
    } catch (error) {
      setError('Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="semantic-query-card">
      <label className="query-label">
        <FaLightbulb size={14} />
        Semantic Query
      </label>
      <form onSubmit={handleSubmit} className="query-form">
        <input
          type="text"
          className="query-input"
          placeholder="Ask a financial question about the selected company..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
        />
        <button type="submit" className="ask-btn" disabled={isLoading || !query.trim()}>
          {isLoading ? 'Processing...' : 'Ask'}
        </button>
      </form>
      
      {(response || isLoading || error) && (
        <div className="response-container">
          {isLoading && (
            <div className="response-loading">
              <div className="loading-spinner"></div>
              <span>Analyzing your query...</span>
            </div>
          )}
          
          {error && (
            <div className="response-error">
              <span className="error-icon">⚠</span>
              {error}
            </div>
          )}
          
          {response && !isLoading && (
            <div className="response-content">
              <div className="response-header">
                <span className="response-label">Response</span>
              </div>
              <div className="response-text">
                <ReactMarkdown>{typeof response === 'string' ? response : JSON.stringify(response, null, 2)}</ReactMarkdown>  
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SemanticQueryCard;
