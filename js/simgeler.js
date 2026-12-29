/* ---------- simgeler ---------- */
/* renk geçişleri (iM, iG, iB...) index.html başındaki #renkler içinde */
const IC = {
  bolt:
    '<path d="M19 1.500L5.500 18h8L11 30.500 26.500 13h-8.500z" fill="url(#iB)" stroke="#dff8ff" stroke-width="1" stroke-linejoin="round"/>',
  coin:
    '<circle cx="16" cy="16" r="14" fill="url(#iG)"/><circle cx="16" cy="16" r="10.500" fill="#9a4f06"/><circle cx="16" cy="15.300" r="10.200" fill="url(#iG)"/><path d="M11 9.500h10l-4 6 4 6H11l4-6z" fill="#8a4604"/>',
  shield:
    '<path d="M16 1.500l12 4v9.500c0 8-5 13-12 15.500C9 28 4 23 4 15V5.500z" fill="url(#iB)"/><path d="M16 5.500l8.300 2.800V15c0 5.500-3.300 9.300-8.300 11.300z" fill="#0b2f78" opacity=".55"/><path d="M16 5.500L7.700 8.300V15c0 5.500 3.300 9.300 8.300 11.300z" fill="#fff" opacity=".25"/>',
  gear:
    '<path d="M16 2l2.200 3.600 4-1.200 1 4.100 4.100 1-1.200 4L29.700 16l-3.600 2.200 1.200 4-4.100 1-1 4.100-4-1.200L16 29.700l-2.200-3.600-4 1.200-1-4.100-4.100-1 1.200-4L2.300 16l3.600-2.200-1.200-4 4.100-1 1-4.100 4 1.200z" fill="url(#iW)"/><circle cx="16" cy="16" r="6.500" fill="#0a1236"/><circle cx="16" cy="16" r="3" fill="#3df2ff"/>',
  cup:
    '<path d="M8 5H3c0 7 2.500 10.500 7 11M24 5h5c0 7-2.500 10.500-7 11" fill="none" stroke="url(#iG)" stroke-width="2.800"/><path d="M8 2h16v9c0 5.500-3.300 9-8 9s-8-3.500-8-9z" fill="url(#iG)"/><path d="M14 19h4v5h-4zM8.500 24h15l1.500 6H7z" fill="url(#iG)"/><path d="M11 5v6c0 2.500.8 4.500 2.300 5.800" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>',
  cal:
    '<path d="M6 5h20l4 4v17l-4 4H6l-4-4V9z" fill="url(#iK)" stroke="#8fe4ff" stroke-width="1.600"/><path d="M6 5h20l4 4v3H2V9z" fill="url(#iR)"/><path d="M9 1.500v6M23 1.500v6" stroke="url(#iW)" stroke-width="3" stroke-linecap="round"/><path d="M9.500 20.500l4.500 4.500 8.500-9" stroke="#4dffa0" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  wheel:
    '<circle cx="16" cy="17" r="14" fill="url(#iG)"/><circle cx="16" cy="17" r="11" fill="#160b3c"/><path d="M16 17V6a11 11 0 019.500 5.500zM16 17h11a11 11 0 01-5.500 9.500zM16 17v11a11 11 0 01-9.500-5.500zM16 17H5a11 11 0 015.500-9.500z" fill="url(#iP)"/><circle cx="16" cy="17" r="3.600" fill="url(#iW)"/><path d="M11.500 1h9L16 9z" fill="url(#iR)"/>',
  film:
    '<path d="M6 5h22l3 3v13l-4 4H4l-3-3V9z" fill="url(#iP)"/><path d="M12.500 9.500v11.500l10-5.700z" fill="#fff"/><path d="M9 29h14" stroke="#b98bff" stroke-width="2.600" stroke-linecap="round"/>',
  glass:
    '<path d="M8 5h16c0 6.500-5 8-5 11s5 4.500 5 11H8c0-6.500 5-8 5-11S8 11.500 8 5z" fill="#0b2146" stroke="#8fe4ff" stroke-width="1.400"/><path d="M10.500 9.500h11c-1 3-4 4.300-5.500 6-1.500-1.700-4.500-3-5.500-6zM10 26c.8-3 3.500-4 6-5 2.500 1 5.200 2 6 5z" fill="url(#iM)"/><path d="M5 2h22v3.600H5zM5 26.400h22V30H5z" fill="url(#iG)"/>',
  list:
    '<path d="M7 4h18l3 3v20l-3 3H7l-3-3V7z" fill="url(#iK)" stroke="#8fe4ff" stroke-width="1.600"/><path d="M11 1.500h10l1.500 5h-13z" fill="url(#iM)"/><path d="M8.500 13.500l2 2 3-3.500M8.500 21.500l2 2 3-3.500" stroke="#4dffa0" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 14h7M17 22h7" stroke="#e4f3ff" stroke-width="2.400" stroke-linecap="round"/>',
  man:
    '<path d="M3 30c0-7.500 5-12 13-12s13 4.500 13 12z" fill="url(#iM)"/><circle cx="16" cy="10" r="8.500" fill="url(#iW)"/><path d="M8.500 8.500h15v4c-4.500 2-10.500 2-15 0z" fill="#0a1236"/><path d="M10.500 10.500h11" stroke="#3df2ff" stroke-width="1.800" stroke-linecap="round"/>',
  cart:
    '<path d="M1.500 4H6l1 3.500h23L26.500 20H10.500z" fill="url(#iB)"/><path d="M1.500 4H6l5 19h15" fill="none" stroke="url(#iW)" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 11v5M18.500 11v5M24 11v5" stroke="#0b2f78" stroke-width="2" stroke-linecap="round"/><circle cx="13" cy="27.500" r="3" fill="url(#iG)"/><circle cx="24" cy="27.500" r="3" fill="url(#iG)"/>',
  ice:
    '<g stroke="url(#iB)" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 2.010L16.010 30M3.900 9l24.200 14M28.100 9L3.900 23M12 4.500l4 4 4-4M12 27.500l4-4 4 4M4 14.500l5.500-1.400L8 7.500M28 17.500l-5.500 1.400 1.500 5.600M28 14.500l-5.500-1.400L24 7.500M4 17.500l5.500 1.400L8 24.500"/></g>',
  mag:
    '<path d="M3 3h9v13a4 4 0 008 0V3h9v13a13 13 0 01-26 0z" fill="url(#iR)"/><path d="M3 3h9v6H3zM20 3h9v6h-9z" fill="url(#iW)"/>',
  caps:
    '<g transform="rotate(35 16 16)"><rect x="8.500" y="1.500" width="15" height="29" rx="7.500" fill="url(#iW)"/><path d="M8.500 16h15v7a7.500 7.500 0 01-15 0z" fill="url(#iM)"/><path d="M12.500 7.500v5" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><path d="M8.500 16h15" stroke="#0a5a3c" stroke-width="1.600"/></g>',
  tick:
    '<path d="M2 8h28v5a3 3 0 000 6v5H2v-5a3 3 0 000-6z" fill="url(#iG)"/><path d="M10 12l5 8M15 12l-5 8M19 12h4v4h-4v4h4" stroke="#6b3300" stroke-width="2.200" fill="none"/>',
  lock:
    '<path d="M9 14V10a7 7 0 0114 0v4" stroke="url(#iW)" stroke-width="3.600" fill="none"/><path d="M6 13h20l2 2v13l-2 2H6l-2-2V15z" fill="url(#iG)"/><circle cx="16" cy="20" r="2.600" fill="#6b3300"/><path d="M16 21v4.500" stroke="#6b3300" stroke-width="2.400" stroke-linecap="round"/>',
};
const I = (n, s = 22) =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${IC[n]}</svg>`;
let tt;
function toast(s) {
  const e = $('toast');
  e.textContent = s;
  e.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => e.classList.remove('on'), 2200);
}
