// Stickers that jump out when a picture is hovered. Each is drawn in a box about 100 wide, centred on 0,0.
const st = (d, w = 6, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pa = (d, c) => `<path d="${d}" fill="${c}"/>`, ci = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const STICKER = {
  laptop: `<rect x="-38" y="-36" width="76" height="54" rx="6" fill="${INK}"/><rect x="-31" y="-29" width="62" height="40" fill="${BLUE}"/>${st('M-20-18-10-9-20 0M-3 1H12', 5, PAPER)}${pa('M-38 20H38L50 34Q50 38 46 38H-46Q-50 38-50 34Z', TAUPE)}${pa('M-10 27H10L13 33H-13Z', PAPER)}`,
  mask: `${pa('M-42-38Q0-24 42-38C48 10 30 38 0 46-30 38-48 10-42-38Z', YELLOW)}${pa('M-29-8q11-15 23 0ZM6-8q11-15 23 0Z', INK)}${pa('M-23 9Q0 17 23 9 16 34 0 34-16 34-23 9Z', INK)}${pa('M-13 13Q0 17 13 13L11 19Q0 22-11 19Z', PAPER)}${ci(-31, 6, 5, ORANGE)}${ci(31, 6, 5, ORANGE)}`,
  spot: `${pa('M-14-8-46 44H26L12 0Z', YELLOW)}<g transform="rotate(24)"><rect x="-20" y="-46" width="40" height="42" rx="8" fill="${INK}"/><rect x="-24" y="-12" width="48" height="11" rx="3" fill="${ORANGE}"/></g>${st('M18-44 40-48V-22', 6)}`,
  ticket: `<g transform="rotate(-12)">${pa('M-48-26H48V-9a9 9 0 0 0 0 18V26H-48V9a9 9 0 0 0 0-18Z', ORANGE)}${st('M20-20V20', 4, PAPER)}${st('M-32-9H4M-32 6H-8', 6, PAPER)}</g>`,
  mega: `<g transform="rotate(-14)">${pa('M-20-16 34-42V42L-20 16Z', ORANGE)}<rect x="-44" y="-16" width="26" height="32" rx="6" fill="${INK}"/>${pa('M-36 16h16l6 28h-16z', INK)}<ellipse cx="34" rx="9" ry="42" fill="${PAPER}"/><ellipse cx="34" rx="5" ry="32" fill="${INK}"/></g>`,
  bulb: `${pa('M0-48a33 33 0 0 1 18 61l-3 13h-30l-3-13A33 33 0 0 1 0-48Z', YELLOW)}${st('M-10-12 0-2 10-12M0-2V22', 4.5)}<rect x="-15" y="26" width="30" height="8" fill="${TAUPE}"/><path d="M-13 36h26q-3 12-13 12t-13-12Z" fill="${INK}"/>`,
  coffee: `${pa('M-34-16H24V22Q24 42 4 42H-14Q-34 42-34 22Z', PINK)}${st('M26-6H34Q44-6 44 6T34 20H26', 8, PINK)}<ellipse cx="-5" cy="-16" rx="29" ry="7" fill="${INK}"/>${st('M-16-32Q-22-40-14-48M4-32Q-2-40 6-48', 5, TAUPE)}`,
  book: `${pa('M0-26Q-22-40-48-32V32Q-22 24 0 38Z', PAPER)}${pa('M0-26Q22-40 48-32V32Q22 24 0 38Z', '#e3dac7')}${st('M0-26V38M-48-32V32Q-22 24 0 38 22 24 48 32V-32Q22-40 0-26-22-40-48-32Z', 5)}${st('M-36-16Q-24-18-12-12M-36 0Q-24-2-12 4M12-12Q24-18 36-16M12 4Q24-2 36 0', 4, BLUE)}`,
  pencil: `<g transform="rotate(40)"><rect x="-11" y="-34" width="22" height="58" fill="${YELLOW}"/><path d="M-4-34h8v58h-8z" fill="${ORANGE}"/>${pa('M-11 24H11L0 50Z', '#ecd3ae')}${pa('M-5 38H5L0 50Z', INK)}<rect x="-11" y="-42" width="22" height="9" fill="${TAUPE}"/><rect x="-11" y="-52" width="22" height="12" rx="4" fill="${PINK}"/></g>`,
  wrench: `<g transform="rotate(40)">${pa('M-9-14V34a9 9 0 0 0 18 0V-14A22 22 0 0 0 12-50V-30L0-24-12-30V-50A22 22 0 0 0-9-14Z', BLUE)}${ci(0, 33, 4, PAPER)}</g>`,
  gauge: `${ci(0, 0, 44, INK)}${ci(0, 0, 35, PAPER)}${st('M-24 12A26 26 0 0 1 10-24', 8, GREEN)}${st('M18-19A26 26 0 0 1 24 12', 8, ORANGE)}${st('M0 6 15-10', 6)}${ci(0, 6, 7, INK)}`,
  phone: `<g transform="rotate(10)"><rect x="-26" y="-46" width="52" height="92" rx="10" fill="${INK}"/><rect x="-20" y="-36" width="40" height="68" rx="2" fill="${YELLOW}"/><rect x="-14" y="-28" width="22" height="13" rx="5" fill="${PAPER}"/><rect x="-6" y="-10" width="20" height="13" rx="5" fill="${BLUE}"/><rect x="-14" y="8" width="24" height="13" rx="5" fill="${PAPER}"/></g>`,
  shield: `${pa('M0-46Q18-34 40-32C42 8 28 34 0 46-28 34-42 8-40-32Q-18-34 0-46Z', GREEN)}${pa('M0-46Q18-34 40-32C42 8 28 34 0 46Z', '#5b6832')}${st('M-17 0-4 14 19-13', 10, PAPER)}`,
  chart: `<rect x="-42" y="-40" width="84" height="80" rx="8" fill="${INK}"/>${pa('M-30 30V6h14v24zM-8 30V-8H6v38zM14 30V-26h14v56z', YELLOW)}${st('M-30-8-6-22 8-20', 5, ORANGE)}`,
  heart: pa('M0 42C-60 2-46-40-20-38-6-37 0-26 0-22 0-26 6-37 20-38 46-40 60 2 0 42Z', ORANGE) + st('M-28-14Q-28-24-19-25', 6, PAPER),
  pin: `${pa('M0 46C-18 18-34 4-34-14A34 34 0 0 1 34-14C34 4 18 18 0 46Z', ORANGE)}${ci(0, -14, 14, PAPER)}${ci(0, -14, 7, INK)}`,
  key: `<g transform="rotate(38)">${st('M0-4V44M2 26H14M2 40H18', 10, INK)}${ci(0, -24, 24, YELLOW)}${ci(0, -28, 9, INK)}</g>`,
  camera: `${pa('M-18-34H18L24-22H-24Z', INK)}<rect x="-46" y="-24" width="92" height="60" rx="9" fill="${INK}"/><path d="M-46-8h92v14h-92z" fill="${PINK}"/>${ci(0, 6, 24, PAPER)}${ci(0, 6, 17, BLUE)}${ci(-5, 1, 5, PAPER)}${ci(34, -15, 4, YELLOW)}`,
  chip: `${st('M-16-32V-44M0-32V-44M16-32V-44M-16 32V44M0 32V44M16 32V44M-32-16H-44M-32 0H-44M-32 16H-44M32-16H44M32 0H44M32 16H44', 7, TAUPE)}<rect x="-33" y="-33" width="66" height="66" rx="7" fill="${INK}"/><rect x="-18" y="-18" width="36" height="36" rx="3" fill="${GREEN}"/>${st('M-9 0H-3L1-9 5 9 8 0H10', 4, PAPER)}`,
  eye: `${pa('M-48 0Q0-52 48 0 0 52-48 0Z', INK)}${pa('M-38 0Q0-38 38 0 0 38-38 0Z', PAPER)}${ci(0, 0, 18, BLUE)}${ci(0, 0, 9, INK)}${ci(-5, -5, 4, PAPER)}`,
  server: `${[-42, -13, 16].map((y, i) => `<rect x="-40" y="${y}" width="80" height="26" rx="5" fill="${INK}"/>${ci(-26, y + 13, 5, [GREEN, YELLOW, ORANGE][i])}${st(`M-10 ${y + 13}H28`, 5, TAUPE)}`).join('')}`,
  bolt: pa('M10-48-30 8H-5L-12 48 30-12H5Z', YELLOW) + st('M10-48-30 8H-5L-12 48 30-12H5Z', 5),
  page: `<rect x="-46" y="-38" width="92" height="76" rx="8" fill="${PAPER}"/><path d="M-46-18V-30q0-8 8-8H38q8 0 8 8V-18Z" fill="${INK}"/>${ci(-34, -28, 4, ORANGE)}${ci(-22, -28, 4, YELLOW)}${ci(-10, -28, 4, GREEN)}<rect x="-36" y="-8" width="30" height="36" fill="${PINK}"/>${st('M6-3H34M6 10H34M6 23H22', 5, TAUPE)}`,
  bug: `${st('M-22-10-40-22M-24 8H-44M-20 24-36 38M22-10 40-22M24 8H44M20 24 36 38M-8-32-16-46M8-32 16-46', 5)}${ci(0, -26, 14, INK)}<ellipse cy="10" rx="28" ry="33" fill="${ORANGE}"/>${st('M0-20V42', 4)}${ci(-13, 0, 6, INK)}${ci(13, 0, 6, INK)}${ci(-11, 21, 5, INK)}${ci(11, 21, 5, INK)}`,
  leaf: `${pa('M-36 34C-52-22-6-46 42-42 46 8 20 46-36 34Z', GREEN)}${st('M-44 44Q-14 6 20-20M-16 14V-10M0 0H22', 5, '#3f4a1d')}`,
  chat: `${pa('M-36-38H36Q46-38 46-28V10Q46 20 36 20H-4L-24 42V20H-36Q-46 20-46 10V-28Q-46-38-36-38Z', BLUE)}${ci(-22, -9, 6, PAPER)}${ci(0, -9, 6, PAPER)}${ci(22, -9, 6, PAPER)}`,
  bag: `${st('M-14-26V-36Q-14-42-8-42H8Q14-42 14-36V-26', 7)}<rect x="-46" y="-26" width="92" height="64" rx="9" fill="${TAUPE}"/><path d="M-46-17q0-9 9-9H37q9 0 9 9V6H-46Z" fill="#6d5749"/><rect x="-9" y="-3" width="18" height="17" rx="3" fill="${YELLOW}"/>`,
  star: pa('M0-46 13-16 45-13 21 9 28 41 0 24-28 41-21 9-45-13-13-16Z', YELLOW) + st('M-14 2Q0 16 14 2', 4.5) + ci(-9, -7, 4, INK) + ci(9, -7, 4, INK),
  plane: `${pa('M-48-4 48-40 14 42-4 12Z', PAPER)}${pa('M48-40-4 12-8 40 6 22Z', TAUPE)}${st('M-48-4 48-40 14 42-4 12ZM-4 12 48-40', 4.5)}`,
  mail: `<rect x="-46" y="-32" width="92" height="64" rx="6" fill="${PAPER}"/>${st('M-43-29 0 6 43-29M-43 29-14-4M43 29 14-4', 5)}${ci(34, -30, 13, ORANGE)}`,
  lens: `${st('M18 18 40 40', 14)}${ci(-8, -8, 34, INK)}${ci(-8, -8, 25, '#d5ebf7')}${st('M-20-14Q-16-22-7-23', 5, PAPER)}`,
  flag: `${st('M-26-44V46', 8)}${pa('M-22-42Q0-52 14-40T44-38V4Q26 12 12 2T-22 2Z', ORANGE)}`,
  ufo: `${pa('M-14 14H14L30 46H-30Z', YELLOW)}${pa('M-24-6a24 28 0 0 1 48 0Z', '#d5ebf7')}<ellipse cy="4" rx="48" ry="16" fill="${PINK}"/>${ci(-26, 5, 5, YELLOW)}${ci(0, 9, 5, YELLOW)}${ci(26, 5, 5, YELLOW)}`
};
// two per picture: the first sits on the outer corner, the second on the inner one
const POPS = { bel: ['wrench', 'gauge'], safenet: ['phone', 'shield'], fax: ['page', 'lens'], sayswho: ['chat', 'bag'], fuzzbuzz: ['lens', 'phone'], faris: ['chart', 'heart'], bmtc: ['ticket', 'pin'], lock: ['key', 'camera'], tedx: ['bulb', 'mega'], stage: ['mask', 'spot'],
  edu: ['book', 'pencil'], prog: ['laptop', 'coffee'], ml: ['chip', 'eye'], api: ['server', 'bolt'], web: ['page', 'phone'], eng: ['bug', 'wrench'], cs: ['pencil', 'laptop'],
  nss: ['leaf', 'heart'], linkedin: ['chat', 'bag'], github: ['star', 'laptop'], evidence: ['lens', 'camera'] };
// loose ones stuck on the name: [sticker, story it opens, line of the name, across, down, lean]
const LOOSE = [['laptop', 'prog', 0, .985, .1, 9], ['mask', 'stage', 1, .015, .93, -10], ['mega', 'tedx', 1, .985, .9, 8], ['bug', 'eng', 0, .43, .04, -14]];
