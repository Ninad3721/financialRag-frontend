import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import DataInputCard from './components/DataInputCard';
import SemanticQueryCard from './components/SemanticQueryCard';
import Footer from './components/Footer';
import './App.css';
import { toast , ToastContainer } from 'react-toastify';
import TimeFrameProvider from './context/timeFrameContext';

function App() {
  const showToast = (message) => {
    toast(message);
  };
  return (
    <>
    <TimeFrameProvider ticker="" year="">
    <ToastContainer />
    <div className="app">
      <Navbar />      
      <main className="main-content">
        <Header />
        <div className="cards-container">
          <DataInputCard showToast={showToast} />
          <SemanticQueryCard showToast={showToast} />
        </div>
      </main>
      <Footer />
    </div>
    </TimeFrameProvider>
    </>
  );
}

export default App;
