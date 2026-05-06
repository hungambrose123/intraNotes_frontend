import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="h-full py-50">
      <div className="max-w-sm rounded overflow-hidden shadow-lg bg-black/70 rounded-lg mx-auto">
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">intraNotes system</div>
          <div className="input-section flex flex-col gap-2">
            <p>Username:  -----</p>
            <p>Password:  -----</p>
          </div>
        </div>
        <div className="px-6 pt-4 pb-6 text-center">
          <Link
            to="/dash"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login