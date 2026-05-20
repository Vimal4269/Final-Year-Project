import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="w-full h-screen overflow-hidden bg-surface flex">
      <Sidebar />
      
      {/* TOP APP BAR */}
      <header className="fixed top-0 right-0 h-toolbar-height flex justify-between items-center px-margin-page bg-surface border-b border-outline-variant ml-[240px] w-[calc(100%-240px)] z-40 pt-[10px] no-drag">
        <div className="flex items-center gap-6">
          <span className="font-label-caps text-label-caps text-on-surface-variant px-3 py-1 bg-surface-container rounded border border-outline-variant">Manual Measurement Mode</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 border-l border-outline-variant pl-4 ml-2">
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors" data-icon="report">report</span>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors" data-icon="settings_brightness">settings_brightness</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 ml-[240px] mt-[48px] h-[calc(100vh-48px-32px)] overflow-y-auto no-drag">
        {children}
      </div>

      {/* BOTTOM STATUS BAR */}
      <footer className="fixed bottom-0 left-[240px] w-[calc(100%-240px)] h-8 bg-surface-container-low border-t border-outline-variant flex items-center justify-between px-margin-page z-40 no-drag">
        <div className="flex items-center gap-4 text-outline text-[11px] font-mono-data">
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> System Online</span>
          <span>|</span>
          <span>Camera: IDS-Peak-v2.1</span>
          <span>|</span>
          <span>Disk Space: 4.2TB Available</span>
        </div>
        <div className="flex items-center gap-4 text-outline text-[11px] font-mono-data">
          <span className="text-primary font-bold">Latency: 12ms</span>
          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]" data-icon="router">router</span> Local Link</span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
