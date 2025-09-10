import React from 'react';
import './App.css'

import AboutUs from './wada project/AboutUs';
import Navbar from './wada project/Navbar';
import Homee from './wada project/Homee';
import ImageGallery from './wada project/ImageGallery';
import OurTeam from './wada project/OurTeam';
import OurServices from  './wada project/OurServices'
import Contactus from './wada project/ContactUs';
import Page from './wada project/Page';

 import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {


  return (
    <>


{/* wada project */}

<BrowserRouter>
<Navbar/>
<Routes>
  <Route path='/' element = {<Homee/>}/>
  <Route path='/about' element = {<AboutUs/>}/>
  <Route path='/gallery' element = {<ImageGallery/>}/>
  <Route path='/team' element = {<OurTeam/>}/>
  <Route path='/services' element = {<OurServices/>}/>
  <Route path='/contact' element = {<Contactus/>}/>
</Routes>
<Page/>
</BrowserRouter> 


    </>
  )
}

export default App