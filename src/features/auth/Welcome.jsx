import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
    const date = new Date();
    const today = new Intl.DateTimeFormat('vi-VN', { weekday: "long", month: "long", day: "numeric" }).format(date);


  return (
    <section className='welcome-section'>
        <p className='my-2 text-lg'>{today}</p>
        <h1 className='my-4 text-2xl font-bold'>Welcome to IntraNotes</h1>
        <p><FontAwesomeIcon icon={faArrowRight} className='mr-2'/><Link to="/dash/notes">View notes</Link></p>
        <p><FontAwesomeIcon icon={faArrowRight} className='mr-2'/><Link to="/dash/users">View users</Link></p>
    </section>
  )
}

export default Welcome