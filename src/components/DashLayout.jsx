import React from "react";
import { Outlet } from "react-router-dom";
import DashHeader from "./DashHeader";
import DashFooter from "./DashFooter";

function DashLayout() {
  return (
    <div className="flex flex-col min-h-screen">
    <DashHeader />
    <div className="dash-container grow px-2 py-1">
      <Outlet />
    </div>
    <DashFooter />
    </div>
  );
}

export default DashLayout;
