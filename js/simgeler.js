/* ---------- simgeler ---------- */
/* renk geçişleri (iM, iG, iB...) index.html başındaki #renkler içinde */
const IC = {
  kos:
    '<circle cx="19.500" cy="5" r="3.600" fill="url(#iW)"/><path d="M17.500 9.500l-5.500 3-2 5M17.500 9.500l3.500 5 5.500 1M17.500 9.500L15 18l5 4-1.500 8M15 18l-4 5-7 .5" stroke="url(#iG)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  zip:
    '<circle cx="16" cy="7" r="3.600" fill="url(#iW)"/><path d="M16 11.500v8M16 13l-7-4M16 13l7-4M16 19.500l-5 3 2 5M16 19.500l5 2.500-3 5" stroke="url(#iB)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 14V4M4 4L1 8M4 4l3 4M28 14V4M28 4l-3 4M28 4l3 4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  egil:
    '<path d="M2 8h28" stroke="url(#iR)" stroke-width="3" stroke-linecap="round"/><path d="M6 8v-5M13 8V3M20 8V3M27 8V3" stroke="url(#iR)" stroke-width="2"/><circle cx="8" cy="17" r="3.600" fill="url(#iW)"/><path d="M11 20.500l8 3.500 9 3M12 21l-3 6M19 24l5-6 5 2" stroke="url(#iN)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  kapi:
    '<path d="M4 30V5l3-3h18l3 3v25h-4.500V6.500h-15V30z" fill="url(#iM)"/><path d="M8.500 6.500h15V30h-15z" fill="#4dffa0" opacity=".35"/><path d="M16 12v11M10.500 17.500h11" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/>',
  nota:
    '<path d="M12 7l15-4v18.500a4.500 4 0 11-3-3.700V9.500l-9 2.400v13.600a4.500 4 0 11-3-3.700z" fill="url(#iW)"/>',
  ses:
    '<path d="M3 12h6l8-7v22l-8-7H3z" fill="url(#iW)"/><path d="M20.500 11.500c2.500 2.500 2.500 6.500 0 9M24.500 8c4.300 4.300 4.300 11.700 0 16" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>',
  atla:
    '<circle cx="12.500" cy="16" r="10.500" fill="url(#iN)"/><circle cx="12.500" cy="16" r="7.800" fill="url(#iW)"/><path d="M12.500 11.200v5l3.200 2" stroke="#1a1446" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 7.500l7 6.200V7.500l7.500 8.500L24 24.500v-6.200l-7 6.200z" fill="url(#iG)" stroke="#5a2a04" stroke-width="1.100" stroke-linejoin="round"/>',
  kasa:
    '<path d="M6 28h5v2.500H6zM21 28h5v2.500h-5z" fill="#08102e"/><rect x="2.500" y="3" width="27" height="26" rx="4.500" fill="url(#iG)"/><rect x="5" y="5.500" width="22" height="21" rx="3" fill="url(#iK)"/><path d="M5 9.500H3.200v4H5M5 18.500H3.200v4H5" fill="#7a3d04"/><circle cx="16.500" cy="16" r="8.200" fill="url(#iM)"/><circle cx="16.500" cy="16" r="6.300" fill="#071a34"/><path d="M16.500 11v1.600M16.500 19.400V21M11.500 16h1.600M19.900 16h1.600" stroke="#8fe4ff" stroke-width="1.300" stroke-linecap="round"/><path d="M16.500 16V12.600M16.500 16l2.700 1.700" stroke="#fff" stroke-width="1.700" stroke-linecap="round"/><circle cx="16.500" cy="16" r="1.300" fill="#ffcf52"/><path d="M7 7.500l4-1M7 9.800l1.500-.4" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".5"/>',
  dunya:
    '<circle cx="16" cy="16" r="12.500" fill="none" stroke="#fff" stroke-width="2.600"/><path d="M3.500 16h25M16 3.500c-8 7.500-8 17.500 0 25M16 3.500c8 7.500 8 17.500 0 25M5.500 9.500h21M5.500 22.500h21" stroke="#fff" stroke-width="2" fill="none"/>',
  konus:
    '<path d="M6 5h20a3 3 0 013 3v12a3 3 0 01-3 3H16l-7 6v-6H6a3 3 0 01-3-3V8a3 3 0 013-3z" fill="url(#iW)"/><path d="M10 18l4-9h.6l4 9M11.500 15h6M20.500 12.500h4.500M22.700 10.500v2c0 3-1.200 5-2.700 6M21 14c1 2.500 2.500 4 4.200 4.500" stroke="#14235c" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  kumar:
    '<circle cx="16" cy="16" r="14.500" fill="url(#iP)"/><circle cx="16" cy="16" r="11.500" fill="#25104f"/><path d="M11 12.500a5 5 0 119 3c-1.500 1.500-4 2-4 5" stroke="url(#iG)" stroke-width="3.600" fill="none" stroke-linecap="round"/><circle cx="16" cy="25" r="2" fill="#ffcf52"/>',
  yol:
    '<path d="M11 2h10l9 28H2z" fill="url(#iK)" stroke="#8fe4ff" stroke-width="1.400"/><path d="M16 4v4M16 12v5M16 21v7" stroke="url(#iG)" stroke-width="2.800"/><path d="M27 1l1 2.600 2.600 1L28 5.600l-1 2.600-1-2.600-2.600-1 2.600-1z" fill="#fff"/>',
  solucan:
    '<circle cx="16" cy="16" r="14.500" fill="#0b1a4a"/><path d="M16 16c3-3 8 0 6 5s-11 5-14-1S9 6 16 5s13 5 12 12" stroke="url(#iB)" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M16 16c-2 2-5 0-4-3s6-4 9-1" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>',
  alarm:
    '<path d="M5 9l5-5M27 9l-5-5M8 28l3-4M24 28l-3-4" stroke="url(#iG)" stroke-width="3.400" stroke-linecap="round"/><circle cx="16" cy="17" r="11.500" fill="url(#iR)"/><circle cx="16" cy="17" r="8.500" fill="#fff"/><path d="M16 11.500V17l4 2.500" stroke="#c3143a" stroke-width="2.600" fill="none" stroke-linecap="round"/>',
  onay:
    '<circle cx="16" cy="16" r="14.500" fill="url(#iM)"/><path d="M9 16.500l5 5 9.500-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  tac:
    '<path d="M2 9l7 6.500L16 4l7 11.500L30 9l-3 16H5z" fill="url(#iE)"/><path d="M5 25h22v4H5z" fill="url(#iG)"/><circle cx="2.500" cy="8" r="2.300" fill="url(#iN)"/><circle cx="16" cy="3.500" r="2.600" fill="url(#iB)"/><circle cx="29.500" cy="8" r="2.300" fill="url(#iN)"/><path d="M16 14l3 4-3 4-3-4z" fill="url(#iR)"/><path d="M5 11.500l5 5 5.500-9" stroke="#fff" stroke-width="1.200" fill="none" opacity=".7"/>',
  kutu:
    '<ellipse cx="16" cy="30" rx="13" ry="1.800" fill="#000" opacity=".4"/><path d="M3 15h26v12.500a2.500 2.500 0 01-2.500 2.500h-21A2.500 2.500 0 013 27.500z" fill="url(#iP)"/><path d="M3 15c0-6 4-9.500 9-9.500h8c5 0 9 3.500 9 9.500z" fill="url(#iN)"/><path d="M2 14h28v4H2z" fill="url(#iE)"/><path d="M7 6.800V30h3.500V5.700zM21.500 5.700V30H25V6.800z" fill="url(#iE)"/><path d="M12.500 12.500h7V20a3.500 3.500 0 01-7 0z" fill="url(#iG)" stroke="#8a4604" stroke-width=".8"/><circle cx="16" cy="17" r="1.500" fill="#6b2d00"/><path d="M16 18v3" stroke="#6b2d00" stroke-width="1.500"/><path d="M16 0l1 2.500L19.500 3.500 17 4.500 16 7l-1-2.500-2.500-1L15 2.500z" fill="#fff"/>',
  bolt:
    '<path d="M16 1l13 7.500v15L16 31 3 23.500v-15z" fill="url(#iE)"/><path d="M16 3.600l10.700 6.200v12.400L16 28.400 5.300 22.200V9.800z" fill="#07245e"/><path d="M16 3.600l10.700 6.200L16 16 5.300 9.800z" fill="url(#iB)" opacity=".85"/><path d="M5.300 9.800L16 16v12.400L5.300 22.200z" fill="#1e7fe0" opacity=".8"/><path d="M18.500 6L9.500 17.500h5.200L12.500 26l9.800-12h-5.600z" fill="#fff" stroke="#8fe9ff" stroke-width="1" stroke-linejoin="round"/><path d="M4 9l12-7 4 2.300L7 12z" fill="#fff" opacity=".4"/>',
  coin:
    '<ellipse cx="16" cy="17.500" rx="14.500" ry="14" fill="#7a3d04"/><circle cx="16" cy="15.500" r="14.500" fill="url(#iE)"/><circle cx="16" cy="15.500" r="11.300" fill="#a85c08"/><circle cx="16" cy="14.800" r="10.900" fill="url(#iG)"/><path d="M10.500 8.500h11v2.200L17.600 15l3.900 4.300v2.200h-11v-2.200l3.900-4.300-3.900-4.300z" fill="#8a4604"/><path d="M12.800 19.800L16 16.600l3.200 3.200zM13.500 10.500h5L16 13z" fill="#ffe9a8"/><circle cx="16" cy="15.500" r="14.500" fill="url(#iH)" opacity=".75"/><path d="M26 3l1 2.600 2.600 1L27 7.600l-1 2.600-1-2.600-2.600-1 2.600-1z" fill="#fff"/>',
  shield:
    '<path d="M16 1l13 4.500v9.800c0 8.200-5.300 13.200-13 16-7.700-2.800-13-7.800-13-16V5.500z" fill="url(#iE)"/><path d="M16 4l10.300 3.500v7.800c0 6.500-4 10.500-10.300 12.900C9.700 25.800 5.700 21.800 5.700 15.300V7.500z" fill="url(#iB)"/><path d="M16 4l10.300 3.500v7.800c0 6.500-4 10.500-10.300 12.900z" fill="#0b3f9c" opacity=".55"/><path d="M16 9l2 4.200 4.500.6-3.300 3.200.8 4.500-4-2.200-4 2.200.8-4.500-3.300-3.200 4.500-.6z" fill="#fff"/><path d="M7.200 8.500L14 6c-3.500 3-5.500 7-6 12-.6-1.500-.8-3-.8-4z" fill="#fff" opacity=".6"/>',
  gear:
    '<path d="M16 2l2.200 3.600 4-1.200 1 4.100 4.100 1-1.200 4L29.700 16l-3.600 2.200 1.200 4-4.100 1-1 4.100-4-1.200L16 29.700l-2.200-3.600-4 1.200-1-4.100-4.100-1 1.200-4L2.300 16l3.600-2.200-1.200-4 4.100-1 1-4.100 4 1.200z" fill="url(#iW)"/><circle cx="16" cy="16" r="6.500" fill="#0a1236"/><circle cx="16" cy="16" r="3" fill="#3df2ff"/>',
  cup:
    '<path d="M8 5H3c0 7 2.500 10.500 7 11M24 5h5c0 7-2.500 10.500-7 11" fill="none" stroke="url(#iG)" stroke-width="2.800"/><path d="M8 2h16v9c0 5.500-3.300 9-8 9s-8-3.500-8-9z" fill="url(#iG)"/><path d="M14 19h4v5h-4zM8.500 24h15l1.500 6H7z" fill="url(#iG)"/><path d="M11 5v6c0 2.500.8 4.500 2.300 5.800" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>',
  cal:
    '<rect x="2" y="5" width="28" height="26" rx="5" fill="#081238"/><rect x="2" y="4" width="28" height="25" rx="5" fill="url(#iW)"/><path d="M2 12V9a5 5 0 015-5h18a5 5 0 015 5v3z" fill="url(#iR)"/><path d="M9 1.500v6M23 1.500v6" stroke="url(#iE)" stroke-width="3.400" stroke-linecap="round"/><rect x="7" y="18" width="18" height="10" rx="1.500" fill="url(#iE)"/><rect x="5.800" y="15" width="20.400" height="4.400" rx="1.200" fill="url(#iG)"/><path d="M14 15h4v13h-4z" fill="url(#iN)"/><path d="M16 15c-5 0-6-5-3-5 2 0 3 3 3 5zM16 15c5 0 6-5 3-5-2 0-3 3-3 5z" fill="url(#iN)" stroke="#fff" stroke-width=".7"/>',
  wheel:
    '<circle cx="16" cy="18" r="13.800" fill="#7a3d04"/><circle cx="16" cy="17" r="13.800" fill="url(#iE)"/><circle cx="16" cy="17" r="11" fill="#12082e"/><g stroke="#fff3bf" stroke-width=".6"><path d="M16 17V6a11 11 0 019.500 5.500z" fill="url(#iN)"/><path d="M16 17l9.500-5.500a11 11 0 010 11z" fill="url(#iB)"/><path d="M16 17l9.500 5.500A11 11 0 0116 28z" fill="url(#iM)"/><path d="M16 17v11a11 11 0 01-9.500-5.500z" fill="url(#iO)"/><path d="M16 17l-9.500 5.500a11 11 0 010-11z" fill="url(#iP)"/><path d="M16 17L6.500 11.500A11 11 0 0116 6z" fill="url(#iG)"/></g><circle cx="16" cy="17" r="3.800" fill="url(#iW)"/><circle cx="16" cy="17" r="1.700" fill="#d9780f"/><path d="M11.500 0h9L16 8.500z" fill="url(#iR)" stroke="#fff" stroke-width=".9" stroke-linejoin="round"/>',
  film:
    '<path d="M6 5h22l3 3v13l-4 4H4l-3-3V9z" fill="url(#iP)"/><path d="M12.500 9.500v11.500l10-5.700z" fill="#fff"/><path d="M9 29h14" stroke="#b98bff" stroke-width="2.600" stroke-linecap="round"/>',
  glass:
    '<path d="M8 5h16c0 6.500-5 8-5 11s5 4.500 5 11H8c0-6.500 5-8 5-11S8 11.500 8 5z" fill="#0b2146" stroke="#8fe4ff" stroke-width="1.400"/><path d="M10.500 9.500h11c-1 3-4 4.300-5.500 6-1.500-1.700-4.500-3-5.500-6zM10 26c.8-3 3.500-4 6-5 2.500 1 5.200 2 6 5z" fill="url(#iM)"/><path d="M5 2h22v3.600H5zM5 26.400h22V30H5z" fill="url(#iG)"/>',
  list:
    '<path d="M7 4h18l3 3v20l-3 3H7l-3-3V7z" fill="url(#iK)" stroke="#8fe4ff" stroke-width="1.600"/><path d="M11 1.500h10l1.500 5h-13z" fill="url(#iM)"/><path d="M8.500 13.500l2 2 3-3.500M8.500 21.500l2 2 3-3.500" stroke="#4dffa0" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 14h7M17 22h7" stroke="#e4f3ff" stroke-width="2.400" stroke-linecap="round"/>',
  man:
    '<path d="M3 30c0-7.500 5-12 13-12s13 4.500 13 12z" fill="url(#iM)"/><circle cx="16" cy="10" r="8.500" fill="url(#iW)"/><path d="M8.500 8.500h15v4c-4.500 2-10.500 2-15 0z" fill="#0a1236"/><path d="M10.500 10.500h11" stroke="#3df2ff" stroke-width="1.800" stroke-linecap="round"/>',
  cart:
    '<path d="M4 14h24v14.500a2 2 0 01-2 2H6a2 2 0 01-2-2z" fill="url(#iK)" stroke="#7fd8ff" stroke-width="1.200"/><path d="M4.500 2h23L31 12H1z" fill="url(#iN)"/><path d="M9.700 2h4.200l-1.300 10H6.500zM18.100 2h4.200l3.200 10h-6.100z" fill="#fff"/><path d="M1 12h6.100a3 3 0 01-6.100 0zM13.300 12h6a3 3 0 01-6 0zM25.400 12H31a3 3 0 01-5.600 0z" fill="#c21c7c"/><path d="M7.100 12h6.200a3 3 0 01-6.200 0zM19.300 12h6.100a3 3 0 01-6.100 0z" fill="#dfe8ff"/><rect x="7" y="18" width="8" height="12.500" rx="1" fill="url(#iG)"/><circle cx="13" cy="24.500" r="1" fill="#7a3d04"/><rect x="18" y="18" width="8" height="7" rx="1" fill="url(#iB)"/><path d="M19 24l5.500-6H27v1z" fill="#fff" opacity=".6"/>',
  ice:
    '<path d="M16 1l13 7.500v15L16 31 3 23.500v-15z" fill="url(#iB)" opacity=".35"/><path d="M16 1l13 7.500v15L16 31 3 23.500v-15z" fill="none" stroke="#c9f5ff" stroke-width="1.400"/><g stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5.500v21M6.900 10.700l18.200 10.600M25.100 10.700L6.900 21.300M13 7.500l3 3 3-3M13 24.500l3-3 3 3M7 14.500l4-1L10 9.500M25 17.500l-4 1 1 4M25 14.500l-4-1 1-4M7 17.500l4 1-1 4"/></g><circle cx="16" cy="16" r="3" fill="#4fd4ff" stroke="#fff" stroke-width="1.200"/><path d="M4.500 9.500L16 3l3 1.700L6 13z" fill="#fff" opacity=".5"/>',
  mag:
    '<path d="M2.500 5h9.500v12a4 4 0 008 0V5h9.500v12a13.500 13.500 0 01-27 0z" fill="#6d0a22"/><path d="M2.500 3H12v12.500a4 4 0 008 0V3h9.500v12.500a13.500 13.500 0 01-27 0z" fill="url(#iR)"/><path d="M2.500 3H12v6.500H2.500zM20 3h9.500v6.500H20z" fill="url(#iW)"/><path d="M5 11.500V16a11 11 0 004 8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M14 1l-1.500 3h2.500L13.500 7M18.500 1L17 4h2.500L18 7" stroke="#8fe9ff" stroke-width="1.300" fill="none" stroke-linejoin="round"/>',
  caps:
    '<g transform="rotate(38 16 16)"><rect x="7.500" y="0" width="17" height="32" rx="8.500" fill="#0a2a24"/><rect x="8.500" y="1" width="15" height="30" rx="7.500" fill="url(#iW)"/><path d="M8.500 16h15v7.500a7.500 7.500 0 01-15 0z" fill="url(#iM)"/><rect x="8" y="13.800" width="16" height="4.400" rx="1.200" fill="url(#iE)"/><path d="M12 5.500v6M12 21v4" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><circle cx="18" cy="23" r="1.500" fill="#fff" opacity=".8"/><circle cx="16" cy="26.500" r="1" fill="#fff" opacity=".8"/></g>',
  tick:
    '<g transform="rotate(-10 16 16)"><path d="M1.500 8h29v5a3.200 3.200 0 000 6.400V25h-29v-5.600a3.200 3.200 0 000-6.400z" fill="#7a3d04"/><path d="M1.500 6.500h29v5a3.200 3.200 0 000 6.400v5.600h-29v-5.600a3.200 3.200 0 000-6.400z" fill="url(#iE)"/><path d="M6 9.500h20v11H6z" fill="none" stroke="#8a4604" stroke-width="1.200" stroke-dasharray="2 1.500"/><path d="M9.500 11.500l5 7M14.500 11.500l-5 7M18 11.500h5v3.500h-5v3.500h5" stroke="#6b2d00" stroke-width="2.400" fill="none"/><path d="M3 7.500h26l-7 5H3z" fill="#fff" opacity=".3"/></g>',
  lock:
    '<path d="M9 14V10a7 7 0 0114 0v4" stroke="url(#iW)" stroke-width="3.600" fill="none"/><path d="M6 13h20l2 2v13l-2 2H6l-2-2V15z" fill="url(#iG)"/><circle cx="16" cy="20" r="2.600" fill="#6b3300"/><path d="M16 21v4.500" stroke="#6b3300" stroke-width="2.400" stroke-linecap="round"/>',
};
const I = (n, s = 22) =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${IC[n]}</svg>`;
/* simgeyi tuvale çizmek için resme çevirir (çark), hazır olunca f çağrılır */
const icR = {};
function icImg(n, f) {
  if (icR[n]) return icR[n].hz ? icR[n] : null;
  const m = (icR[n] = new Image());
  m.onload = () => ((m.hz = 1), f && f());
  m.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="-1 -1 34 34">${$('renkler').innerHTML}${IC[n]}</svg>`);
  return null;
}
let tt;
function toast(s) {
  const e = $('toast');
  e.textContent = s;
  e.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => e.classList.remove('on'), 2200);
}
