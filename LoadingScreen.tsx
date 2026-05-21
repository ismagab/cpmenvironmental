"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return Math.min(p + Math.random() * 18, 100);
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position:'fixed', inset:0, zIndex:9999, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', backgroundColor:'#0e1f15' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ animation:'spin 3s linear infinite', marginBottom:'24px' }}>
        <circle cx="40" cy="40" r="36" stroke="#2d6a45" strokeWidth="2"/>
        <circle cx="40" cy="40" r="28" stroke="#7ecb60" strokeWidth="1" strokeDasharray="4 4"/>
        <circle cx="40" cy="40" r="12" fill="#1a4a2e"/>
        <text x="40" y="44" textAnchor="middle" fill="#7ecb60" fontSize="10" fontFamily="Bebas Neue, sans-serif" letterSpacing="1">CPM</text>
      </svg>
      <p style={{ fontFamily:'Bebas Neue, sans-serif', color:'#7ecb60', fontSize:'28px', letterSpacing:'6px', marginBottom:'4px' }}>CPM ENVIRONMENTAL</p>
      <p style={{ color:'rgba(126,203,96,0.4)', fontSize:'11px', letterSpacing:'3px', textTransform:'uppercase', marginBottom:'32px' }}>Loading experience…</p>
      <div style={{ width:'200px', height:'2px', background:'rgba(255,255,255,0.08)', borderRadius:'999px', overflow:'hidden' }}>
        <div style={{ height:'100%', background:'linear-gradient(90deg,#7ecb60,#c8a96e)', borderRadius:'999px', width:`${Math.min(progress,100)}%`, transition:'width 0.2s ease' }}/>
      </div>
      <p style={{ color:'rgba(126,203,96,0.3)', fontSize:'11px', letterSpacing:'3px', marginTop:'12px', fontFamily:'Bebas Neue, sans-serif' }}>
        {Math.min(Math.round(progress),100)}%
      </p>
    </div>
  );
}
