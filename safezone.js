// "Güvenli alan": where TikTok, Instagram Reels and YouTube Shorts put their own buttons and text
// over a 9:16 video. Drawn over the crop frame in the preview only (never in the download).
// Sizes are in a 1080×1920 frame and approximate: the apps shift them a little between versions
// and phone sizes, so the dashed box is "keep faces and text inside this".

export const SAFE_ZONES = {
  tiktok: { label: 'TikTok', top: 160, bottom: 400, left: 60, right: 140 },
  reels: { label: 'Reels', top: 220, bottom: 450, left: 60, right: 140 },
  shorts: { label: 'Shorts', top: 160, bottom: 480, left: 50, right: 150 },
};

const W = 1080, H = 1920;
const ICON = 'fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
const heart = (x, y) => `<path transform="translate(${x - 36} ${y - 32})" d="M36 64 C10 44 0 30 0 18 C0 7 9 0 19 0 C27 0 33 5 36 11 C39 5 45 0 53 0 C63 0 72 7 72 18 C72 30 62 44 36 64Z" ${ICON}/>`;
const bubble = (x, y) => `<path transform="translate(${x - 34} ${y - 30})" d="M34 0 C53 0 68 12 68 28 C68 44 53 56 34 56 C29 56 24 55 20 54 L4 62 L9 47 C3 42 0 35 0 28 C0 12 15 0 34 0Z" ${ICON}/>`;
const share = (x, y) => `<path transform="translate(${x - 34} ${y - 30})" d="M40 0 L68 26 L40 52 L40 36 C20 36 8 42 0 58 C4 34 16 18 40 16Z" ${ICON}/>`;
const mark = (x, y) => `<path transform="translate(${x - 24} ${y - 32})" d="M0 0 H48 V64 L24 48 L0 64Z" ${ICON}/>`;
const dots = (x, y) => [-22, 0, 22].map((d) => `<circle cx="${x + d}" cy="${y}" r="6" fill="#fff"/>`).join('');
const avatar = (x, y) => `<circle cx="${x}" cy="${y}" r="44" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="5"/>`;
const disc = (x, y) => `<circle cx="${x}" cy="${y}" r="38" fill="rgba(0,0,0,.4)" stroke="#fff" stroke-width="10"/><circle cx="${x}" cy="${y}" r="10" fill="#fff"/>`;
const count = (x, y, s) => `<text x="${x}" y="${y}" fill="#fff" font-size="30" font-weight="600" text-anchor="middle">${s}</text>`;
const bar = (x, y, w, h = 26) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="rgba(255,255,255,.8)"/>`;
const text = (x, y, s, size = 40, weight = 700, anchor = 'start', fill = '#fff') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

function ui(p) {
  if (p === 'tiktok') {
    const x = 1000;
    return text(540, 105, 'Takip edilenler', 38, 600, 'end', 'rgba(255,255,255,.7)') + text(580, 105, 'Sana özel', 40, 700)
      + `<rect x="604" y="122" width="90" height="6" rx="3" fill="#fff"/>`
      + avatar(x, 820) + heart(x, 980) + count(x, 1050, '12,4B') + bubble(x, 1140) + count(x, 1210, '318')
      + mark(x, 1300) + count(x, 1375, '1.024') + share(x, 1460) + count(x, 1530, 'Paylaş') + disc(x, 1640)
      + text(60, 1560, '@kullaniciadi', 40) + bar(60, 1600, 640) + bar(60, 1645, 460) + text(60, 1720, '♪ orijinal ses', 32, 500)
      + `<rect x="0" y="1790" width="1080" height="130" fill="rgba(0,0,0,.55)"/>`;
  }
  if (p === 'reels') {
    const x = 1000;
    return text(60, 120, 'Reels', 54, 800)
      + `<rect x="938" y="78" width="70" height="54" rx="12" ${ICON}/><circle cx="973" cy="105" r="14" ${ICON}/>`
      + heart(x, 1000) + count(x, 1070, '12,4 B') + bubble(x, 1160) + count(x, 1230, '318') + share(x, 1320) + count(x, 1390, '96')
      + dots(x, 1470) + `<rect x="962" y="1540" width="76" height="76" rx="14" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="5"/>`
      + avatar(100, 1530) + text(165, 1545, 'kullaniciadi', 38) + `<rect x="420" y="1508" width="150" height="54" rx="14" fill="none" stroke="#fff" stroke-width="4"/>` + text(495, 1546, 'Takip et', 30, 600, 'middle')
      + bar(60, 1610, 700) + text(60, 1700, '♪ kullaniciadi · Orijinal ses', 32, 500)
      + `<rect x="0" y="1790" width="1080" height="130" fill="rgba(0,0,0,.55)"/>`;
  }
  // shorts
  const x = 1000;
  return `<circle cx="900" cy="100" r="26" ${ICON}/><path d="M920 120 L945 145" ${ICON}/>` + dots(1010, 100)
    + heart(x, 900) + count(x, 970, '12 B') + `<path transform="translate(${x - 36} 1020) rotate(180 36 32)" d="M36 64 C10 44 0 30 0 18 C0 7 9 0 19 0 C27 0 33 5 36 11 C39 5 45 0 53 0 C63 0 72 7 72 18 C72 30 62 44 36 64Z" ${ICON}/>` + count(x, 1130, 'Beğenme')
    + bubble(x, 1220) + count(x, 1290, '318') + share(x, 1380) + count(x, 1450, 'Paylaş') + `<rect x="962" y="1500" width="76" height="76" rx="14" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="5"/>`
    + avatar(100, 1480) + text(165, 1495, '@kanal', 38) + `<rect x="330" y="1455" width="170" height="60" rx="30" fill="#fff"/>` + text(415, 1497, 'Abone ol', 30, 700, 'middle', '#000')
    + bar(60, 1560, 720) + bar(60, 1605, 420)
    + `<rect x="0" y="1760" width="1080" height="160" fill="rgba(0,0,0,.55)"/>`;
}

export function safeZoneSvg(p) {
  const z = SAFE_ZONES[p] || SAFE_ZONES.tiktok;
  const sx = z.left, sy = z.top, sw = W - z.left - z.right, sh = H - z.top - z.bottom;
  // Dim outside the safe box (even-odd hole), dashed edge, then the app's own UI.
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
    <path fill="rgba(255,64,64,.16)" fill-rule="evenodd" d="M0 0H${W}V${H}H0Z M${sx} ${sy}V${sy + sh}H${sx + sw}V${sy}Z"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-dasharray="24 16"/>
    <g opacity=".9">${ui(p)}</g>
  </svg>`;
}

// Which part of the frame (0–1 of the height) the app covers at the bottom and the top.
export function safeBounds(p) {
  const z = SAFE_ZONES[p] || SAFE_ZONES.tiktok;
  return { top: z.top / H, bottom: 1 - z.bottom / H, left: z.left / W, right: 1 - z.right / W };
}
