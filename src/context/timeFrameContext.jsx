import React, { createContext, useState } from 'react';

export const TimeFrameContext = createContext();

export const TimeFrameProvider = ({ children }) => {
  const [selectedTicker, setSelectedTicker] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedQuarter, setSelectedQuarter] = useState('');

  return (
    <TimeFrameContext.Provider value={{ selectedTicker, setSelectedTicker, selectedYear, setSelectedYear, selectedQuarter, setSelectedQuarter }}>
      {children}
    </TimeFrameContext.Provider>
  );
};

export default TimeFrameProvider;

