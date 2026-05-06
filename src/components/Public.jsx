import { Link } from "react-router-dom";

import React from "react";

function Public() {
  return (
    <div className="h-full py-50">
<div className="max-w-sm rounded overflow-hidden shadow-lg bg-black/70 rounded-lg mx-auto">
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">intraNotes system</div>
        <p>Secure, easy-to-use note-taking for your team.</p>
        <div className="public__features">
          <div className="feature">
            <h3>Organize Your Thoughts</h3>
            <p>Create and categorize notes effortlessly.</p>
          </div>
          <div className="feature">
            <h3>Collaborate Seamlessly</h3>
            <p>Share notes with your team in real-time.</p>
          </div>
          <div className="feature">
            <h3>Access Anywhere</h3>
            <p>Access your notes from any device, anytime.</p>
          </div>
        </div>
      </div>
      <div className="px-6 pt-4 pb-6 text-center">
        <Link to="/login" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Login
        </Link>
      </div>
    </div>
    </div>
    
  );
}

export default Public;
