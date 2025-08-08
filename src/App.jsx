
import { useState } from 'react'
import './App.css'
import AOS from 'aos';
import 'aos/dist/aos.css';


import React from "react";
import { BrowserRouter as Router ,Routes, Route, HashRouter } from "react-router-dom";
import About from './components/About';
import Store  from './components/Store';
import Event from './components/Event';
import Home from './components/Home';
import Paint  from './components/Paint';
import Log from './components/Log';

import Sign from './components/Sign';
import Studio from './components/Studio';



function App() {
    const [count, setCount] = useState(0)

  return (
     <div style={{ backgroundColor: 'white', fontFamily:'sans-serif'}}>
              <HashRouter>
      <Routes>
       <Route path="/" element={<Home/>} />
        <Route path="/Paint" element={<Paint/>} />

        <Route path="/Event" element={<Event/>} />
        <Route path="/Studio" element={<Studio/>} />
        <Route path="/Sign" element={<Sign/>} />
      
        <Route path="/Log" element={<Log/>} />

        <Route path="/Store" element={<Store />} />
        <Route path="/About" element={<About/>} />

      </Routes>
    </HashRouter>
    </div>
  );
}

export default App;