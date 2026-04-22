import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Receive props from App.js
function Home({ unreadCount, setIsSidebarOpen, notifications }) {
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  useEffect(() => {
    const collegeId = localStorage.getItem("collegeId");
    const token = localStorage.getItem("token");
    
    if (!collegeId || !token) {
      navigate("/login");
    } else {
      setUser(collegeId);
    }
  }, [navigate]);

  const handleSignOut = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-transparent text-white font-sans selection:bg-cyan-500/30">
      
      {/* --- AXIOM NAVBAR --- */}
      <nav className="w-full flex justify-between items-center px-10 py-6 sticky top-0 z-50 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center font-black text-black shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-transform hover:rotate-12">F</div>
          <h1 className="text-xl font-black tracking-tighter italic uppercase text-white">Found It</h1>
        </div>

        <div className="flex items-center gap-6">
          {/* ✅ EXACT CAPSULE FROM image_71006a.png */}
          <div className="flex items-center bg-[#0d1117] border border-white/5 rounded-[20px] p-1.5 pr-6 gap-4 shadow-2xl transition-all">
            
            {/* Notification Bell Box */}
            <div className="relative group">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="w-12 h-12 bg-[#161b22] rounded-[14px] flex items-center justify-center transition-transform active:scale-95 hover:bg-[#1c232b]"
              >
                {/* Cyan Outline Bell Icon */}
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>

              {/* Red Circle Badge */}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e11d48] text-white text-[10px] font-black min-w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-[#0d1117]">
                  {unreadCount}
                </span>
              )}
            </div>

            {/* Active User Text Section */}
            <div className="flex flex-col min-w-[120px]">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none mb-1">Active</span>
              <span className="text-[15px] font-bold text-gray-200 tracking-tight leading-none truncate">
                {user}
              </span>
            </div>

            {/* Profile Avatar Outline Icon */}
            <div className="ml-1 opacity-60">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>

          {/* Logout Icon Button (image_71006a.png style) */}
          <button
            onClick={handleSignOut}
            className="text-gray-500 hover:text-red-500 transition-colors p-2"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </nav>

      {/* --- CONTENT GRID --- */}
      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <header className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent italic tracking-tighter uppercase">
            Recover Fast.
          </h2>
          <p className="text-gray-500 text-xs uppercase tracking-[0.4em] font-black opacity-70">Autonomous Campus Recovery Network</p>
        </header>

        <div className="grid md:grid-cols-2 gap-10">
          {/* FOUND CARD */}
          <div className="bg-black/40 backdrop-blur-xl border border-white/5 p-10 rounded-[2.5rem] hover:border-cyan-500/40 transition-all group relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
               <span className="text-8xl font-black italic">FIND</span>
            </div>
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-8 border border-cyan-500/20 group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <span className="text-4xl text-cyan-400">🔍</span>
            </div>
            <h3 className="text-3xl font-black mb-3 italic tracking-tighter uppercase">I Found Gear</h3>
            <p className="text-gray-500 mb-10 font-bold text-sm leading-relaxed">Reporting a found item will trigger the AI matching system and notify potential owners.</p>
            <div className="flex flex-col gap-4">
              <button onClick={() => navigate("/report-found")} className="w-full bg-cyan-500 text-black font-black py-4 rounded-2xl hover:bg-cyan-400 active:scale-95 transition-all shadow-[0_10px_20px_rgba(6,182,212,0.2)] uppercase tracking-tight">Report Found</button>
              <button onClick={() => navigate("/view-found")} className="w-full bg-white/5 text-cyan-400 border border-cyan-500/20 font-bold py-4 rounded-2xl hover:bg-cyan-500/10 transition-all uppercase text-xs tracking-widest">Browse Database</button>
            </div>
          </div>

          {/* LOST CARD */}
          <div className="bg-black/40 backdrop-blur-xl border border-white/5 p-10 rounded-[2.5rem] hover:border-blue-500/40 transition-all group relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
               <span className="text-8xl font-black italic">LOST</span>
            </div>
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20 group-hover:scale-110 group-hover:-rotate-6 transition-transform">
              <span className="text-4xl text-blue-400">🎒</span>
            </div>
            <h3 className="text-3xl font-black mb-3 italic tracking-tighter uppercase">I Lost Gear</h3>
            <p className="text-gray-500 mb-10 font-bold text-sm leading-relaxed">File a report to search against the campus-wide found database and get real-time pings.</p>
            <div className="flex flex-col gap-4">
              <button onClick={() => navigate("/report-lost")} className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-500 active:scale-95 transition-all shadow-[0_10px_20px_rgba(37,99,235,0.2)] uppercase tracking-tight">Report Lost</button>
              <button onClick={() => navigate("/view-lost")} className="w-full bg-white/5 text-blue-400 border border-blue-500/20 font-bold py-4 rounded-2xl hover:bg-blue-500/10 transition-all uppercase text-xs tracking-widest">Search Database</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;