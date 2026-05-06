import React from 'react'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faHouse} from '@fortawesome/free-solid-svg-icons'
import { useNavigate, useLocation } from 'react-router-dom'

function DashFooter() {
    const navigate = useNavigate();
    const {pathname} = useLocation();

    let goHomeButton = null;
    if(pathname !== '/dash'){
        goHomeButton = <button className='dash-footer-button btn-primary' title='Home' onClick={() => navigate('/dash')}>
            <FontAwesomeIcon icon={faHouse} />
        </button>
    }

  return (
    <footer className='dash-footer w-full px-4 py-5 border-t-4 border-white/70 bg-black/70 flex gap-2 text-xl'>
        {goHomeButton}
        <p>Current user: John Doe</p>
        <p>Status: Active </p>
    </footer>
  )
}

export default DashFooter