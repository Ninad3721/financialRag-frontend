import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="main-title">
          <span className="title-dark">Sovereign Financial</span>
          <br />
          <span className="title-blue">Intelligence Hub</span>
        </h1>
        <p className="subtitle">
          Transform raw regulatory filings into structured vectors. Query multi-modal
          <br />
          data with editorial precision and institutional authority.
        </p>
      </div>
    </header>
  );
};

export default Header;
