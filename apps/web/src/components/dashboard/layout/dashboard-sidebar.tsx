"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import SidebarLink from "./sidebar-link";
import { DASHBOARD_NAVIGATION } from "@/constants/dashboard-navigation";

const SidebarContent = () => {
  return (
    <>
      {/* Logo */}
      <div className="flex h-20 items-center border-b border-white/10 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-bold text-white shadow-lg shadow-blue-500/20">
            N
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">NextRound AI</h2>

            <p className="text-xs text-slate-400">Interview Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {DASHBOARD_NAVIGATION.map((item) => (
          <SidebarLink
            key={item.href}
            label={item.label}
            href={item.href}
            icon={item.icon}
          />
        ))}
      </div>
    </>
  );
};

const DashboardSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden h-screen w-72 flex-shrink-0 border-r border-white/10 bg-slate-900/50 backdrop-blur-xl lg:flex lg:flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-5 z-50 rounded-xl border border-white/10 bg-slate-900 p-2 text-white lg:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden">
          {/* Sidebar */}
          <aside className="flex h-full w-72 flex-col border-r border-white/10 bg-slate-950">
            {/* Top */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-bold text-white">
                  N
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">NextRound AI</h2>

                  <p className="text-xs text-slate-400">Dashboard</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex flex-1 flex-col gap-2 p-4">
              {DASHBOARD_NAVIGATION.map((item) => (
                <SidebarLink
                  key={item.href}
                  label={item.label}
                  href={item.href}
                  icon={item.icon}
                />
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default DashboardSidebar;
