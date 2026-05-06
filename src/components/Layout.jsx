import { Outlet } from "react-router-dom";

import React from 'react'

function Layout() {
  return (
    <div className="bg-[url(/images/backgroundImage.jpg)] bg-cover bg-center bg-black/50 bg-blend-multiply w-full h-screen text-white">
      <Outlet />
    </div>
  )
}

export default Layout