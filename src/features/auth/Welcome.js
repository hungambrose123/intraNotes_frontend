import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
    const date = new Date();
    const today = new Intl.DateTimeFormat('vi-VN, { weekday: "long", month: "long", day: "numeric" }').format(date);


  return (
    <section className='welcome-section'>
        <p>{today}</p>
        <h1>Welcome to IntraNotes</h1>
        <p><Link to="/dash/notes">View notes</Link></p>
        <p><Link to="/dash/users">View users</Link></p>
    </section>
  )
}

export default Welcome