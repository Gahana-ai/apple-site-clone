import React from "react";
import { useState } from "react";
import './App.css';
import Navbar from "./Navbar";
import Hero from "./Hero";
import Latest from "./Latest";
import Help from "./Help";
import Access from "./Access";
import Quick from "./quick";
import Footer from "./Footer";
import Savings from "./Savings";
import Experience from "./Experience";
import Loud from "./Loud";
import StoreDifference from "./StoreDifference";

function App(){
  const [active, setActive] = useState("");

  return(
    <>
      <Navbar active={active} setActive={setActive}/>
      
      <div className={active ? "main-content-blur" : "main-content" }>
        <Hero />
        <Latest />
        <StoreDifference />
        <Help />
        <Access />
        <Experience />
        <Loud />
        <Savings />
        <Quick />
        <Footer />
      </div>
    </>
  )
}

export default App;