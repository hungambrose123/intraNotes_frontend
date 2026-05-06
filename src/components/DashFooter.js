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
    <footer className='dash-footer'>
        <p>Current user: John Doe</p>
        <p>Status: Active </p>
    </footer>
  )
}

export default DashFooter