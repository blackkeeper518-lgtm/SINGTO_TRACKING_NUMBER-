"use client";

import React, { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://xbwcuifizktwubsymscs.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhid2N1aWZpemt0d3Vic3ltc2NzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4OTg1NjgsImV4cCI6MjA5NzQ3NDU2OH0.qD0Kc-XVjanJekwyp5Dh00MJKf6T76MC6YqBvgYfLvc"
);

export default function SINGTO_STORE_V31_FIXED() {
  const [phone, setPhone] = useState("");
  // @ts-ignore
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // @ts-ignore
  const cleanName = (name: any) => {
    if (!name) return "ลูกค้า VIP 💎"; 
    const cleaned = String(name).replace(/^[0-9\s\.\-\/]+/, ""); 
    return cleaned.trim() !== "" ? cleaned : String(name);
  };

  const handleSearch = async () => {
    if (phone.length < 9) { 
      alert("กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง");
      return;
    }
    setLoading(true);
    setTrackingData(null);
    try {
      const { data, error } = await supabase
        .rpc("get_parcel_by_phone", { search_phone: phone }) 
        .maybeSingle();

      if (data) {
        setTrackingData(data);
      } else {
        alert("ไม่พบข้อมูลพัสดุในระบบ SINGTO STORE");
      }
      if (error) throw error;
    } catch (err) {
      console.error(err);
      alert("ระบบเชื่อมต่อขัดข้อง กรุณาลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center text-white relative overflow-hidden bg-[#0D0800] font-sans px-4">
      <link href="https://googleapis.com" rel="stylesheet" />
      
      {/* 🌌 Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1100] via-[#0D0800] to-black" />
      <div className="absolute top-[-5%] right-[-5%] w-[450px] h-[450px] bg-[#FF8C00] opacity-[0.12] blur-[100px] rounded-full" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[350px] h-[350px] bg-[#FFD700] opacity-[0.1] blur-[90px] rounded-full" />

      <style jsx global>{`
        @keyframes rotateBorder { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes logoSweep { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes bounceName { 0%, 20%, 50%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-10px); } 60% { transform: translateY(-5px); } }
        .neon-glow-orange { text-shadow: 0 0 10px #FFD700, 0 0 20px #FF8C00; }
        .neon-glow-white { text-shadow: 0 0 8px rgba(255,255,255,0.9); }
      `}</style>

      <div className="relative z-10 w-full max-w-md p-6">
        <div className="text-center mb-10">
          <h1 className="text-7xl font-black tracking-tighter bg-gradient-to-r from-white via-[#FFD700] to-white bg-[length:200%_auto] text-transparent bg-clip-text animate-[logoSweep_5s_linear_infinite] drop-shadow-[0_0_20px_rgba(255,140,0,0.8)] leading-tight" style={{ fontFamily: "'Rubik Puddles', cursive" }}>
            SINGTO
          </h1>
          <div className="mt-2 flex flex-col gap-2">
            <p className="text-2xl font-bold text-white neon-glow-white tracking-widest uppercase italic" style={{ fontFamily: "'Sriracha', cursive" }}>✧บุหรี่นอกราคาส่ง✧</p>
            <p className="text-[10px] tracking-[0.05em] text-orange-300 font-bold uppercase neon-glow-orange opacity-90 leading-relaxed">
              {"| \"𝓢𝓘𝓝𝓖𝓣𝓞° | คุณภาพเหนือระดับ สำหรับคนรักสายควัน"}
            </p>
          </div>
        </div>

        {/* 🔍 INPUT */}
        <div className="space-y-5 mb-8">
          <input 
            type="tel" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            placeholder="กรอกเบอร์โทรศัพท์" 
            className="w-full p-5 text-center text-2xl bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl outline-none focus:border-[#FF8C00] text-white" 
          />
          <button onClick={handleSearch} className="relative w-full py-5 rounded-2xl font-black text-xl text-white overflow-hidden shadow-2xl transition-transform active:scale-95 group">
            <div className="absolute inset-0">
               <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[conic-gradient(transparent,transparent,transparent,#fff,#FFD700)] animate-[rotateBorder_3s_linear_infinite]" />
            </div>
            <div className="absolute inset-[3px] bg-gradient-to-br from-[#FFD700] to-[#FF8C00] rounded-[13px] z-0 shadow-lg" />
            <span className="relative z-10 neon-glow-white uppercase tracking-widest">{loading ? "กำลังค้นหา..." : "เช็คเลขพัสดุ"}</span>
          </button>
        </div>

        {/* 📦 RESULT */}
        {trackingData && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative p-[2px] rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(255,140,0,0.5)]">
               <div className="absolute inset-0">
                  <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[conic-gradient(transparent,transparent,transparent,#FFD700,#FF8C00,#fff)] animate-[rotateBorder_4s_linear_infinite]" />
               </div>
               <div className="relative bg-[#1A1100]/95 backdrop-blur-xl p-6 rounded-[14px] text-center border border-white/5">
                  <span className="text-xs text-orange-400 font-black uppercase tracking-[0.2em] neon-glow-orange">คุณคือลูกค้า VIP</span>
                  <div className="animate-[bounceName_2s_infinite] mt-2">
                    <h2 className="text-4xl text-white font-black uppercase tracking-tight neon-glow-white leading-tight">
                      {cleanName(trackingData.customer)}
                    </h2>
                  </div>
                  {trackingData.is_phone_valid === false && (
                    <p className="text-[11px] text-red-400 mt-2 font-bold animate-pulse">⚠️ ข้อมูลเบอร์โทรไม่สมบูรณ์ กรุณาแจ้งแอดมินเพื่อแก้ไข</p>
                  )}
               </div>
            </div>

            <div onClick={() => { navigator.clipboard.writeText(trackingData.track); setCopied(true); setTimeout(() => setCopied(false), 2000); }} 
              className="p-5 bg-white/5 border border-white/10 rounded-2xl cursor-pointer text-center relative hover:bg-white/10 transition-all shadow-lg overflow-hidden">
              <p className="text-xs text-gray-400 mb-1 uppercase tracking-tighter">แตะคัดลอกเลขพัสดุ</p>
              <p className="text-2xl font-mono font-bold text-orange-200 tracking-[0.1em] neon-glow-orange uppercase">
                {trackingData.track}
              </p>
              {copied && <div className="absolute inset-0 flex items-center justify-center bg-[#FF8C00] rounded-2xl font-bold animate-in fade-in neon-glow-white">COPIED!</div>}
            </div>

            <div className="py-2 text-center">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest neon-glow-white opacity-60">ยอดชำระปลายทาง</p>
                <p className="text-7xl text-white font-black neon-glow-orange mt-1 drop-shadow-xl leading-none">
                  ฿{Number(trackingData.cod).toLocaleString()}
                </p>
            </div>

            {/* 🔗 BUTTONS */}
            <div className="grid gap-3">
              <a href={`https://flashexpress.co.th{trackingData.track}`} target="_blank" className="block p-5 border-2 border-dashed border-orange-500/50 rounded-2xl bg-orange-500/10 text-center animate-pulse active:scale-95 transition-transform">
                  <p className="text-lg font-black text-white italic tracking-tighter neon-glow-white uppercase">👉 ดูสถานะจริงที่ FLASH EXPRESS</p>
              </a>
              <a href="https://line.me" target="_blank" className="block py-4 rounded-xl font-bold text-white text-center bg-[#06C755] shadow-lg hover:scale-[1.02] transition-transform">
                💬 สอบถามแอดมิน: @singoto-store
              </a>
            </div>

            <div className="mt-4 p-5 border-2 border-dashed border-orange-500/50 rounded-2xl bg-orange-500/10 text-center animate-pulse shadow-lg">
                <p className="text-[10px] text-orange-300 font-bold uppercase tracking-widest mb-1 neon-glow-orange">Special Offer for you</p>
                <p className="text-lg font-black text-white italic tracking-tight neon-glow-white">เช็คพัสดุเสร็จแล้ว รับสิทธิ์ซื้อซ้ำราคาพิเศษทันที!</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
