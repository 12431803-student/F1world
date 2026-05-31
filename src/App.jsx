import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Teams from './pages/Teams';
import Drivers from './pages/Drivers';
import Standings from './pages/Standings';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/'          Component={Home} />
          <Route path='/teams'     Component={Teams} />
          <Route path='/drivers'   Component={Drivers} />
          <Route path='/standings' Component={Standings} />
          <Route path='/contact'   Component={Contact} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
