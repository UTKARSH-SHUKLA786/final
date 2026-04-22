import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotificationSidebar = ({
  isOpen,
  onClose,
  notifications = [],
  onOpenChat,
  currentUserCollegeId 
}) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleConfirm = async (itemId, role) => {
    try {
      const res = await fetch("http://localhost:8080/api/items/confirm-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, userRole: role })
      });
      const data = await res.json();
      if (data.success) {
        alert(role === "founder" ? "✅ Handover Recorded!" : "✅ Item Received! Karma Updated.");
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch (err) { alert("Server error"); }
  };

  // ✅ New function to view item details
  const handleViewItem = (itemId, message) => {
    // Agar message mein 'LOST' word hai ya lost item notification hai to view-lost par bhejega
    const isLost = message.toLowerCase().includes('lost');
    const path = isLost ? `/view-lost/${itemId}` : `/view-found/${itemId}`;
    navigate(path);
    onClose(); // Sidebar band kar dega click ke baad
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90]" onClick={onClose}></div>

      <div className="fixed top-0 right-0 w-[380px] h-full bg-[#0a0a0c]/95 backdrop-blur-2xl border-l border-white/10 z-[100] flex flex-col shadow-2xl">
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/2">
          <div>
            <h2 className="text-cyan-400 font-black text-xl tracking-tighter italic">NOTIFICATIONS</h2>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">System Log</p>
          </div>
          <button onClick={onClose} className="text-white text-2xl hover:text-red-500 transition-colors">×</button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {notifications.map((n, i) => {
            const isVerified = n.message.includes("Karma") || n.message.includes("credited");
            const targetId = (currentUserCollegeId === n.ownerId) ? n.recipientId : n.ownerId;
            const isFounder = currentUserCollegeId === n.recipientId;
            const isClaimer = currentUserCollegeId === n.ownerId;

            return (
              <div key={n._id || i} className={`p-5 rounded-3xl border transition-all ${isVerified ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/10'}`}>
                <p className="text-[11px] text-gray-300 mb-4 font-bold leading-relaxed">{n.message}</p>
                
                <div className="grid grid-cols-2 gap-2">
                  {/* ✅ VIEW ITEM OPTION (Added as requested) */}
                  <button 
                    onClick={() => handleViewItem(n.itemId, n.message)}
                    className="col-span-2 py-2.5 bg-white/10 text-white text-[9px] font-black rounded-xl uppercase border border-white/10 hover:bg-white/20 transition-all"
                  >
                    🔍 View Item Details
                  </button>

                  {isFounder && !isVerified && (
                    <button onClick={() => handleConfirm(n.itemId, "founder")} className="py-2.5 bg-yellow-500 text-black text-[9px] font-black rounded-xl uppercase">📦 Handover</button>
                  )}
                  {isClaimer && !isVerified && (
                    <button onClick={() => handleConfirm(n.itemId, "claimer")} className="py-2.5 bg-blue-500 text-white text-[9px] font-black rounded-xl uppercase">✅ Received</button>
                  )}
                  {!isVerified && (
                    <button onClick={() => onOpenChat(targetId)} className="py-2.5 bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 text-[9px] font-black rounded-xl uppercase">💬 Chat</button>
                  )}
                  {isVerified && (
                    <div className="col-span-2 py-2 bg-green-500/10 text-green-400 text-[9px] font-black rounded-xl border border-green-500/30 text-center uppercase tracking-widest">⭐ Task Completed</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default NotificationSidebar;