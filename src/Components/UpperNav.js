import React from 'react'
import { MicVocal } from 'lucide-react';
import "../Components/UpperNav.css"

const UpperNav = () => {
  return (
    <>
    
    <div className="upper-nav-container">
      <div className="upper-nav-content">
        <MicVocal  className="upper-nav-icon" />
        <a href="#calculator" className="upper-nav-link">
          Billing revenue calculator | Estimate your monthly revenue leaks in 90 seconds →
        </a>
      </div>
    </div>
    
    </>
  )
}

export default UpperNav