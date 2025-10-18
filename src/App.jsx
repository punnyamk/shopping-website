import { useState } from 'react'
import Navbar from './Navbar';
import Home from './Home';
import Recommended from './Recommended';
import Groceries from './Groceries'
import Footer from './Footer';

function App() {
  

  return (
    <>
    <Navbar/>
    <Home/>
    <Recommended/>
    <Groceries/>
    <Footer/>
    </>
  )
}


export default App
