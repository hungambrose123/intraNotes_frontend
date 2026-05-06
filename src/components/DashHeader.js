import React from 'react'
import { Link } from 'react-router-dom'

function DashHeader() {
  return (
    <header className="dash-header">
      <div className='dash-header-container'>
         <Link to="/notes"> <h1>Your notes</h1></Link>
         <nav className='dash-header-nav'>

         </nav>
        </div>
    </header>
  )
}

export default DashHeader