import React from 'react';
import AppRoutes from './routs';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';


function App() {
  return (
    <>
      <Header/>
        <AppRoutes />
      <Footer/>
    </>
  );
}

export default App;
