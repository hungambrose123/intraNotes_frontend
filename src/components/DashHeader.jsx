import React from 'react'
import { Link } from 'react-router-dom'

function DashHeader() {
  return (
    <header className="dash-header w-full px-4 py-5 border-b-4 border-white/70 bg-black/70">
      <div className='dash-header-container'>
         <Link to="/dash"> <h1 className='text-4xl font-bold'>intraNotes</h1></Link>
         <nav className='dash-header-nav'>

         </nav>
        </div>
    </header>
  )
}

export default DashHeader