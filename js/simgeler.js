/* ---------- simgeler ---------- */
const IC = {
  bolt: '<path d="M14 1L4 14h6l-2 9 11-13h-7z" fill="#6ee1ff"/>',
  coin: '<circle cx="12" cy="12" r="10" fill="#d79a1e"/><circle cx="11.3" cy="11.3" r="8.4" fill="#ffd566"/><path d="M8 6h7l-3 5.3 3 5.7H8l3-5.700z" fill="#a86f08"/>',
  shield:
    '<path d="M12 1l9 3v7c0 6-4 10-9 12-5-2-9-6-9-12V4z" fill="#3aa9cc"/><path d="M12 1v22c-5-2-9-6-9-12V4z" fill="#8fe8ff"/>',
  gear: '<path d="M10 1h4l.6 3 2.500 1 2.600-1.700 2.800 2.800L20.800 8.700l1 2.500 1.200.8v2l-3 .6-1 2.500 1.700 2.600-2.800 2.800-2.600-1.700-2.500 1L12 23h-2l-.6-3-2.500-1-2.600 1.700-2.800-2.800L3.200 15.300l-1-2.500L1 12v-2l3-.6 1-2.500L3.300 4.300l2.800-2.800 2.600 1.700z" fill="#dfe7fa"/><circle cx="12" cy="12" r="4" fill="#0d1531"/>',
  cup: '<path d="M6 2h12v3h4c0 5-2 7-5 7.500-1 2-2 3-3.500 3.500V19H17v3H7v-3h3.500v-3C9 15.500 8 14.500 7 12.500 4 12 2 10 2 5h4zM6 7H4.500c.2 1.600.8 2.500 1.800 3zM18 7v3c1-.5 1.600-1.400 1.800-3z" fill="#ffd566"/>',
  cal: '<rect x="2" y="4" width="20" height="18" rx="3" fill="#f1f5fb"/><path d="M2 9V7a3 3 0 013-3h14a3 3 0 013 3v2z" fill="#ff4a5c"/><path d="M7 1v5M17 1v5" stroke="#f1f5fb" stroke-width="2.500"/><path d="M7 15l3.500 3.500L17 12" stroke="#17a566" stroke-width="3" fill="none"/>',
  wheel:
    '<circle cx="12" cy="12" r="11" fill="#ffd566"/><path d="M12 12V2a10 10 0 017 3zM12 12h10a10 10 0 01-3 7zM12 12v10a10 10 0 01-7-3zM12 12H2a10 10 0 013-7z" fill="#a066f0"/><circle cx="12" cy="12" r="3" fill="#fff"/>',
  film: '<rect x="1" y="4" width="22" height="16" rx="3" fill="#c9a6ff"/><path d="M9.500 8v8l7-4z" fill="#220c46"/>',
  glass:
    '<path d="M4 1h16v3H4zM4 20h16v3H4z" fill="#f1f5fb"/><path d="M6 4h12c0 5-4 6-4 8s4 3 4 8H6c0-5 4-6 4-8S6 9 6 4z" fill="#4dffa0"/>',
  list: '<rect x="3" y="3" width="18" height="20" rx="3" fill="#f1f5fb"/><rect x="8" y="1" width="8" height="4" rx="1.500" fill="#4dffa0"/><path d="M7 10h10M7 14h10M7 18h6" stroke="#0d1531" stroke-width="2"/>',
  man: '<circle cx="12" cy="7" r="5.500" fill="#f1f5fb"/><path d="M1.500 23c0-6 4-9 10.500-9s10.500 3 10.500 9z" fill="#4dffa0"/>',
  cart: '<path d="M1 3h4l3 12h11l3-9H7" fill="none" stroke="#f1f5fb" stroke-width="2.600"/><circle cx="9.500" cy="20" r="2.300" fill="#ffd566"/><circle cx="17.500" cy="20" r="2.300" fill="#ffd566"/>',
  ice: '<path d="M12 1v22M2.500 6.500l19 11M21.500 6.500l-19 11M9 3l3 3 3-3M9 21l3-3 3 3" stroke="#8fe4ff" stroke-width="2.400" fill="none" stroke-linecap="round"/>',
  mag: '<path d="M2 2h6v10a4 4 0 008 0V2h6v10a10 10 0 01-20 0z" fill="#ff6a78"/><path d="M2 2h6v4H2zM16 2h6v4h-6z" fill="#fff"/>',
  caps: '<rect x="6" y="1" width="12" height="22" rx="6" fill="#f1f5fb"/><path d="M6 12h12v5a6 6 0 01-12 0z" fill="#4dffa0"/>',
  tick: '<path d="M1 6h22v4a2 2 0 000 4v4H1v-4a2 2 0 000-4z" fill="#ffd566"/><path d="M7 9l4 6M11 9l-4 6M14 9h3v3h-3v3h3" stroke="#5a3a00" stroke-width="1.800" fill="none"/>',
  lock: '<rect x="3" y="10" width="18" height="13" rx="3" fill="#ffd566"/><path d="M7 10V7a5 5 0 0110 0v3" stroke="#ffd566" stroke-width="3" fill="none"/>',
};
const I = (n, s = 22) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
let tt;
function toast(s) {
  const e = $('toast');
  e.textContent = s;
  e.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => e.classList.remove('on'), 2200);
}
