import React from 'react';

export function Peeks() {
  return (<>
    <svg className="peek p1" viewBox="0 0 120 70" aria-hidden="true"><rect width="120" height="70" rx="4" fill="#fff"/><rect x="6" y="6" width="108" height="58" fill="none" stroke="#1d1b1f" strokeDasharray="3 3"/><text x="60" y="30" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="13">ADMIT ONE</text><text x="60" y="48" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9">design dept. · 2026</text></svg>
    <svg className="peek p2" viewBox="0 0 120 80" aria-hidden="true"><rect width="120" height="80" rx="3" fill="#ff6a2b"/><path d="M0 0 60 44 120 0" fill="none" stroke="#c94a17" strokeWidth="2"/><rect x="82" y="50" width="28" height="22" fill="#fff"/><rect x="85" y="53" width="22" height="16" fill="#9fe86b"/></svg>
    <svg className="peek p3" viewBox="0 0 80 80" aria-hidden="true"><defs><pattern id="g" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#7d8be8" opacity=".55"/><rect width="10" height="5" fill="#7d8be8" opacity=".55"/></pattern></defs><rect width="80" height="80" fill="url(#g)"/></svg>
    <svg className="peek p4" viewBox="0 0 80 96" aria-hidden="true"><rect width="80" height="96" fill="#fff"/><g fill="#1d1b1f"><rect x="10" y="12" width="3" height="56"/><rect x="16" y="12" width="1.5" height="56"/><rect x="21" y="12" width="4" height="56"/><rect x="29" y="12" width="2" height="56"/><rect x="34" y="12" width="5" height="56"/><rect x="42" y="12" width="1.5" height="56"/><rect x="47" y="12" width="3" height="56"/><rect x="54" y="12" width="2" height="56"/><rect x="60" y="12" width="4" height="56"/><rect x="67" y="12" width="2" height="56"/></g><text x="40" y="84" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8">PORTFOLIO-2026</text></svg>
  </>);
}

export function CoverArt() {
  return (<>
    <svg viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stopColor="#d7cbfa"/><stop offset=".5" stopColor="#f3efff"/><stop offset="1" stopColor="#a995e6"/></linearGradient></defs>
      <path d="M-20 20 L40 -20 L420 540 L360 580Z" fill="url(#rb)" opacity=".9"/>
      <path d="M420 20 L360 -20 L-20 540 L40 580Z" fill="url(#rb)" opacity=".9"/>
    </svg>
    <span className="lbl"><b>design journal</b><span>click to open</span></span>
  </>);
}
