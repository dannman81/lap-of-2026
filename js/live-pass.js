/* Lap of 2026 — 직관 장면: 지구본이 돌아 핀이 꽂히면 목걸이에 걸린 패독 패스가 내려오고, 누르면 휙 돌아 뒷면에 그날의 결과가 나옴 */
'use strict';
(() => {
  const W = 250, H = 372, D = '#17181E'; // 패스 기준 크기(px)와 바탕 먹색
  // 손글씨: Mr Dafoe (SIL OFL 1.1, (c) Alejandro Paul)에서 뽑은 글자 모양 [경로, viewBox]
  const SCRIPT = {"Guest":["M74-56Q77-55 77-54L77-53Q77-51 73-47Q56-28 49-18Q47-15 43-9Q39-3 37 0Q34 4 30 9Q27 14 24 18Q21 21 16 25Q12 30 8 32Q-1 39-11 42Q-13 42-16 40Q-18 39-18 37Q-18 31-10 23Q-1 16 13 11Q15 11 15 10L44-24L46-26Q46-27 46-27Q46-27 46-27Q45-27 41-23Q37-18 34-15Q31-11 25-7Q20-2 13 3Q6 7 1 7Q-6 7-8-1Q-8-3-8-5Q-8-14 0-25Q8-35 19-43Q30-51 43-57Q56-62 66-62L66-62Q70-62 72-60Q74-58 74-56Q74-56 74-56M-13 36Q-13 37-13 37L-12 37Q-10 37 0 27Q10 18 12 13Q12 13 12 13Q5 16-4 25Q-13 34-13 36M70-54Q71-54 71-55Q71-55 70-55Q64-55 54-51Q45-47 35-40Q25-33 16-23Q6-13 1-3Q0-3 0-2Q0-2 1-2Q6-2 27-18Q48-35 70-54M82-9Q96-17 114-30Q115-29 115-28Q115-27 114-27Q113-26 111-24Q110-22 104-18Q99-13 95-10Q83 0 77 1Q75 2 73 2Q70 2 70-3Q70-5 71-7Q72-9 72-9Q72-10 72-10Q72-10 72-10Q73-10 73-11Q73-11 72-11Q71-11 69-8Q66-5 64-4Q62-2 60-1Q57 1 56 1Q52 1 52-3Q52-5 53-9Q57-16 64-23Q71-31 74-31Q75-31 76-30Q77-29 77-28Q77-27 75-25Q73-23 70-20Q67-17 65-15Q64-13 64-12Q64-11 65-11Q66-11 68-13Q74-17 81-22Q88-28 90-31Q91-32 93-32Q98-32 98-31Q98-30 94-25Q79-12 79-9Q79-8 80-8Q80-8 82-9M127-30Q124-30 118-25Q112-19 112-18Q112-18 112-18Q114-18 121-23Q127-28 127-30Q127-30 127-30M105 2Q98 2 98-8Q98-13 103-20Q108-27 115-31Q122-35 127-35Q130-35 132-33Q134-31 134-30Q134-26 129-22Q124-18 119-16Q114-13 112-13Q111-13 110-14Q110-15 109-15Q108-15 107-12Q105-9 105-8Q105-6 106-6Q114-6 123-10Q132-15 147-26Q148-27 151-28Q153-30 153-30Q154-29 154-28Q154-27 153-27Q148-22 140-15Q132-9 122-4Q112 2 105 2M146-7Q149-7 152-12Q155-16 156-20Q158-24 158-27Q158-28 157-28Q156-28 154-27L141-17Q140-16 138-16Q136-16 136-17Q136-18 136-18Q137-19 138-19Q145-24 158-36Q159-38 161-38Q162-38 165-37Q167-36 167-35Q167-29 166-24Q165-20 164-17Q163-14 163-14Q163-14 163-14Q163-14 164-14Q171-18 183-27L185-29Q186-28 186-27Q186-26 185-25Q185-25 180-21Q175-17 169-12Q163-7 156-3Q149 1 146 1Q136 1 136-10Q136-11 137-12Q138-12 139-12Q139-12 139-11Q140-10 141-9Q142-7 146-7M215-46L220-46Q230-46 234-43Q236-43 236-42Q236-41 234-41Q233-40 221-39Q209-38 205-38Q203-37 196-31Q190-24 183-17Q177-9 177-6Q177-5 178-5Q178-5 179-5Q180-5 181-5Q200-16 218-30Q219-29 219-28Q219-27 218-26Q217-25 215-23Q213-21 208-17Q203-12 198-8Q185 2 180 3Q178 4 176 4Q174 4 171 1Q169-1 169-5Q169-10 175-18Q181-26 190-34Q191-35 191-36Q191-36 189-36L183-36Q169-36 169-39Q166-40 166-41Q166-41 166-41Q167-41 167-41Q167-41 168-42Q169-42 179-43Q189-45 203-46L209-55Q210-56 214-56Q217-56 217-55Q217-54 216-53L214-49Q213-48 213-47Q213-46 215-46","-18 -62 255 104"],"Sunday":["M41-25L31-24Q22-24 18-25Q15-26 13-26Q10-27 9-29Q5-31 5-36Q5-37 7-40Q8-43 12-47Q17-51 22-54Q28-58 38-60Q47-63 58-63Q62-63 66-62Q71-61 73-60Q76-59 78-56Q81-53 81-50Q81-47 75-44Q69-40 59-40Q50-40 50-42Q50-43 55-44Q61-46 67-48Q73-50 73-52Q73-54 68-54Q39-54 18-39Q15-36 15-34Q15-30 35-30Q54-30 54-20Q54-13 45-7Q35-1 22 3Q9 6-2 6Q-7 6-13 4Q-19 1-19-3Q-19-5-17-5Q-5-6-2-7Q-1-8 0-8Q0-8 0-7Q0-7-1-6Q-2-6-4-5Q-6-4-6-4Q-6-3-4-3Q-2-3 6-5Q14-7 23-9Q32-12 39-15Q47-19 47-22Q47-25 41-25M83-9Q98-17 116-30Q117-29 117-28Q117-27 116-27Q115-26 113-24Q111-22 106-18Q101-13 96-10Q84 0 79 1Q77 2 75 2Q71 2 71-3Q71-5 72-7Q73-9 73-9Q74-10 74-10Q74-10 74-10Q74-10 74-11Q74-11 73-11Q73-11 70-8Q67-5 65-4Q64-2 61-1Q59 1 57 1Q53 1 53-3Q53-5 55-9Q58-16 65-23Q72-31 75-31Q77-31 77-30Q78-29 78-28Q78-27 76-25Q74-23 71-20Q68-17 67-15Q66-13 66-12Q66-11 67-11Q67-11 69-13Q75-17 82-22Q90-28 92-31Q92-32 95-32Q100-32 100-31Q100-30 95-25Q81-12 81-9Q81-8 81-8Q82-8 83-9M119-33Q120-33 122-32Q123-31 123-30Q123-30 123-29L115-19Q114-17 114-17Q114-17 114-17L115-17Q126-25 134-31Q135-32 136-32Q137-32 137-32L140-31Q141-31 141-30Q141-29 141-29Q139-26 136-24Q134-21 133-20Q132-18 130-17Q129-15 128-14Q127-13 127-12Q126-11 125-10Q125-8 125-6Q125-5 126-5Q127-5 130-7Q133-8 137-11Q142-14 149-19Q156-25 161-28Q162-28 162-27Q162-26 161-25Q158-22 153-17Q148-12 138-5Q128 3 124 3Q116 3 116-5Q116-8 119-11L123-17Q124-18 124-18Q124-19 123-18Q106-4 101-1Q100-1 99-1Q96-1 96-4Q96-5 96-5Q103-12 106-16Q109-19 111-23Q114-27 116-30Q118-33 119-33M151-8Q152-8 158-13Q164-18 170-23L176-28Q176-28 176-29Q176-29 176-29Q172-29 166-24Q160-20 155-15Q151-10 151-9Q151-8 151-8M168-7Q168-7 169-7Q170-7 175-10Q188-17 207-30Q208-29 208-28Q208-27 207-27Q206-26 204-24Q202-22 197-18Q192-13 187-10Q175 0 170 1Q168 2 166 2Q164 2 162 0Q160-1 160-2Q160-4 161-7Q162-10 162-11Q162-11 162-11Q162-11 161-10Q160-9 158-7Q156-5 151-2Q146 2 143 2Q143 2 142 2Q141 1 140 0Q139-1 139-4Q139-7 143-12Q147-17 152-23Q158-28 165-31Q171-35 176-35Q178-35 179-33Q179-33 186-42Q192-50 201-58Q210-67 215-67Q217-67 217-65Q217-63 214-58Q210-54 207-50Q203-47 197-41Q183-28 175-19Q168-10 168-7M206-4L206-11Q206-11 206-11Q206-11 206-10Q204-9 202-7Q200-5 195-2Q191 2 188 2Q187 2 186 2Q186 1 184 0Q183-1 183-4Q183-7 187-12Q191-17 197-23Q202-28 209-31Q216-35 221-35Q223-35 224-33Q225-34 225-34Q226-34 227-32Q228-32 229-32Q229-31 229-30Q229-29 228-28Q226-25 223-22Q220-19 219-17Q218-16 216-14Q214-11 214-9Q224-14 246-30Q247-29 247-28Q247-27 246-27Q245-26 244-25Q243-24 240-21Q236-18 233-16Q230-13 226-10Q222-6 219-4Q211 1 209 1Q207 1 206 0Q206-1 206-4M195-8Q197-8 203-13Q209-18 214-23L220-28Q220-28 220-29Q220-29 220-29Q216-29 210-24Q204-20 200-15Q195-10 195-9Q195-8 195-8M265-32Q269-32 269-30Q269-29 269-29Q254-13 236 11Q231 19 225 25Q220 31 215 34Q210 37 205 37Q202 37 200 36Q198 35 198 32Q198 27 204 21Q209 15 216 11Q223 7 228 6L230 7Q231 7 237-1Q243-9 243-9Q243-9 243-9L241-8Q234-1 230-1Q227-1 227-5Q227-10 235-21Q244-32 247-32Q248-32 248-32Q251-31 251-30Q251-29 251-29Q250-29 249-27Q247-25 245-23Q244-22 242-19Q237-14 237-12Q237-11 238-11Q239-11 240-12Q255-22 263-31Q263-32 265-32M204 33Q207 32 213 26Q219 20 223 15L227 10Q228 9 228 9Q228 9 228 9Q224 9 218 14Q213 19 208 24Q203 30 203 33Q203 33 204 33","-19 -67 288 104"],"Saturday":["M41-25L31-24Q22-24 18-25Q15-26 13-26Q10-27 9-29Q5-31 5-36Q5-37 7-40Q8-43 12-47Q17-51 22-54Q28-58 38-60Q47-63 58-63Q62-63 66-62Q71-61 73-60Q76-59 78-56Q81-53 81-50Q81-47 75-44Q69-40 59-40Q50-40 50-42Q50-43 55-44Q61-46 67-48Q73-50 73-52Q73-54 68-54Q39-54 18-39Q15-36 15-34Q15-30 35-30Q54-30 54-20Q54-13 45-7Q35-1 22 3Q9 6-2 6Q-7 6-13 4Q-19 1-19-3Q-19-5-17-5Q-5-6-2-7Q-1-8 0-8Q0-8 0-7Q0-7-1-6Q-2-6-4-5Q-6-4-6-4Q-6-3-4-3Q-2-3 6-5Q14-7 23-9Q32-12 39-15Q47-19 47-22Q47-25 41-25M74-4L75-11Q75-11 75-11Q75-11 75-10Q73-9 71-7Q69-5 64-2Q60 2 57 2Q56 2 55 2Q55 1 53 0Q52-1 52-4Q52-7 56-12Q60-17 66-23Q71-28 78-31Q85-35 90-35Q91-35 93-33Q94-34 94-34Q95-34 96-32Q97-32 97-32Q98-31 98-30Q98-29 97-28Q95-25 92-22Q89-19 88-17Q87-16 85-14Q83-11 83-9Q93-14 115-30Q116-29 116-28Q116-27 115-27Q114-26 113-25Q112-24 109-21Q105-18 102-16Q99-13 95-10Q91-6 88-4Q80 1 78 1Q76 1 75 0Q74-1 74-4M64-8Q65-8 72-13Q78-18 83-23L89-28Q89-28 89-29Q89-29 89-29Q85-29 79-24Q73-20 68-15Q64-10 64-9Q64-8 64-8M142-46L147-46Q157-46 161-43Q163-43 163-42Q163-41 161-41Q159-40 148-39Q136-38 132-38Q130-37 123-31Q116-24 110-17Q104-9 104-6Q104-5 104-5Q105-5 106-5Q106-5 108-5Q127-16 145-30Q146-29 146-28Q146-27 145-26Q144-25 142-23Q140-21 135-17Q129-12 125-8Q112 2 107 3Q105 4 103 4Q100 4 98 1Q96-1 96-5Q96-10 102-18Q107-26 117-34Q118-35 118-36Q118-36 116-36L109-36Q96-36 96-39Q93-40 93-41Q93-41 93-41Q93-41 94-41Q94-41 95-42Q95-42 106-43Q116-45 129-46L136-55Q137-56 140-56Q144-56 144-55Q144-54 143-53L141-49Q140-48 140-47Q140-46 142-46M153-9Q168-17 186-30Q187-29 187-28Q187-27 186-27Q185-26 183-24Q181-22 176-18Q171-13 166-10Q155 0 149 1Q147 2 145 2Q142 2 142-3Q142-5 143-7Q144-9 144-9Q144-10 144-10Q144-10 144-10Q144-10 144-11Q144-11 144-11Q143-11 140-8Q138-5 136-4Q134-2 132-1Q129 1 128 1Q124 1 124-3Q124-5 125-9Q129-16 136-23Q143-31 146-31Q147-31 148-30Q149-29 149-28Q149-27 147-25Q145-23 142-20Q139-17 137-15Q136-13 136-12Q136-11 137-11Q138-11 140-13Q145-17 153-22Q160-28 162-31Q163-32 165-32Q170-32 170-31Q170-30 165-25Q151-12 151-9Q151-8 152-8Q152-8 153-9M171-19Q176-22 182-27Q179-29 178-31Q178-32 178-32Q178-34 179-35Q180-35 183-35Q184-35 190-33Q195-30 197-30Q198-30 201-31Q203-32 205-32Q206-32 207-31Q210-28 210-27Q210-26 209-26Q208-25 205-23Q201-21 198-18Q195-16 192-13Q189-9 189-8Q189-7 190-7Q195-7 226-29Q227-29 227-28Q227-27 219-19Q211-12 201-5Q191 2 186 2Q179 2 179-5Q179-9 182-12Q185-16 193-22Q191-22 188-23Q185-23 184-25Q182-22 175-17Q174-16 172-16Q169-16 169-17Q169-17 171-19M216-8Q218-8 224-13Q230-18 236-23L241-28Q241-28 241-29Q241-29 241-29Q237-29 231-24Q225-20 221-15Q216-10 216-9Q216-8 216-8M234-7Q234-7 234-7Q235-7 240-10Q254-17 272-30Q273-29 273-28Q273-27 272-27Q271-26 269-24Q267-22 262-18Q257-13 253-10Q241 0 235 1Q233 2 231 2Q229 2 228 0Q226-1 226-2Q226-4 227-7Q227-10 227-11Q227-11 227-11Q227-11 227-10Q225-9 223-7Q221-5 217-2Q212 2 209 2Q208 2 207 2Q207 1 206 0Q204-1 204-4Q204-7 208-12Q212-17 218-23Q223-28 230-31Q237-35 242-35Q244-35 245-33Q245-33 251-42Q258-50 267-58Q276-67 281-67Q283-67 283-65Q283-63 279-58Q276-54 272-50Q268-47 262-41Q248-28 241-19Q234-10 234-7M271-4L272-11Q272-11 272-11Q272-11 271-10Q270-9 268-7Q266-5 261-2Q256 2 253 2Q253 2 252 2Q251 1 250 0Q249-1 249-4Q249-7 253-12Q257-17 262-23Q268-28 274-31Q281-35 286-35Q288-35 289-33Q290-34 291-34Q292-34 293-32Q293-32 294-32Q295-31 295-30Q295-29 293-28Q291-25 288-22Q286-19 284-17Q283-16 282-14Q280-11 279-9Q290-14 312-30Q312-29 312-28Q312-27 312-27Q311-26 310-25Q309-24 305-21Q302-18 299-16Q295-13 291-10Q287-6 284-4Q276 1 275 1Q273 1 272 0Q271-1 271-4M261-8Q262-8 268-13Q274-18 280-23L285-28Q286-28 286-29Q286-29 286-29Q282-29 276-24Q270-20 265-15Q261-10 261-9Q261-8 261-8M330-32Q335-32 335-30Q335-29 334-29Q320-13 302 11Q296 19 291 25Q285 31 281 34Q276 37 271 37Q268 37 266 36Q264 35 264 32Q264 27 269 21Q275 15 281 11Q288 7 293 6L295 7Q296 7 302-1Q309-9 309-9Q309-9 309-9L307-8Q299-1 295-1Q292-1 292-5Q292-10 301-21Q309-32 313-32Q313-32 314-32Q316-31 316-30Q316-29 316-29Q316-29 314-27Q312-25 311-23Q309-22 307-19Q303-14 303-12Q303-11 303-11Q304-11 306-12Q320-22 328-31Q329-32 330-32M269 33Q273 32 279 26Q284 20 289 15L293 10Q293 9 293 9Q293 9 293 9Q290 9 284 14Q278 19 273 24Q269 30 269 33Q269 33 269 33","-19 -67 354 104"]};
  const script = (w, css, fill) => `<svg style="${css}" viewBox="${SCRIPT[w][1]}"><path d="${SCRIPT[w][0]}" fill="${fill}"/></svg>`;
  const ink = hex => { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }, l = .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); return l > .19 ? D : '#fff'; };
  const place = r => r.venue.replace(/ \(.*/, '');

  // 앞면: 그라데이션·질감 없이 색 면으로만
  function front(rn, i, A, B, id) {
    const r = R(rn), I = ink(A), nmGp = raceName(r), fs = Math.min(34, Math.floor(210 / (nmGp.length * .68)));
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>
      <pattern id="h${id}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="16" height="16" fill="${A}"/><rect width="16" height="8" fill="${D}"/></pattern>
      <pattern id="c${id}" width="20" height="20" y="252" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff"/><path d="M0 0H10V20H20V10H0Z" fill="${D}"/></pattern></defs>
      <rect width="${W}" height="${H}" fill="${A}"/><rect width="${W}" height="38" fill="url(#h${id})"/>
      <text x="18" y="70" font-family="AB" font-size="15" fill="${I}">LAP OF</text><text x="${W - 18}" y="70" text-anchor="end" font-family="AB" font-size="15" fill="${I}">2026</text>
      <g transform="translate(19 92)" fill="${I}"><path d="M0 0H37L64 64V0H96V104H60Q44 104 37 88Z"/><path d="M105 0H137V104H105Z"/><path d="M146 0H174A37 37 0 0 1 178 74V104H146V46H172A8.500 8.500 0 0 0 172 29H146Z"/></g>
      <svg x="8" y="169" width="160" height="71" viewBox="-26 -70 271 120"><path d="${SCRIPT.Guest[0]}" fill="${B}" stroke="${D}" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/></svg>
      <rect y="252" width="${W}" height="20" fill="url(#c${id})"/><rect y="272" width="${W}" height="100" fill="${D}"/>
      <text x="18" y="${318 + fs * .1}" font-family="PT" font-weight="900" font-size="${fs}" letter-spacing="-1.500" fill="#fff">${esc(nmGp)}</text>
      <text x="18" y="347" font-family="PT" font-weight="700" font-size="13" fill="#fff" opacity=".7">${esc(place(r))} · ${r.date}</text></svg>`;
  }
  function back(rn, i, A) {
    const r = R(rn), P = pal(), ln = raceLine(rn), dr = ln.find(x => !x.team), tm = ln.find(x => x.team), desc = raceDesc(rn) || '', ko = S.lang === 'ko';
    const day = new Date(Date.UTC(2026, +r.date.slice(0, 2) - 1, +r.date.slice(3))).getUTCDay() === 6 ? 'Saturday' : 'Sunday'; // 라스베이거스·아제르바이잔은 토요일 결승
    const light = ink(A) === D ? A : '#fff';
    return `<i class="lptab"></i>${script(day, `position:absolute;left:16px;top:52px;height:${day === 'Sunday' ? 46 : 42}px`, light)}
      <div class="lpgp">${esc(raceName(r))}</div><div class="lpwh">${esc(place(r))} · 2026.${r.date}</div>
      <div class="lprow">${window.CIRCUITS && CIRCUITS[rn] ? `<svg class="lpcirc" viewBox="-28 -28 156 156"><path d="${CIRCUITS[rn]}"/></svg>` : ''}
        <div class="lpgu"><small>GUEST</small><b>${esc(nm())}</b></div>${S.team ? `<div class="lpgu"><small>TEAM</small><img src="assets/logos/${P.logo}.png" alt=""></div>` : ''}</div>
      <div class="lpres"><div class="lpnum">${dr ? `<div><small>${esc(dr.who)}</small><b class="${/^P\d/.test(dr.p) ? 'ab' : 'tx'}">${esc(dr.p)}</b></div>` : ''}${tm ? `<div><small>${esc(L(TEAMS[S.team]))}${ko ? ' 포인트' : ' points'}</small><b class="ab">+${tm.pts}</b></div>` : ''}</div>
        ${desc ? `<p${desc.length > 42 ? ' class="s"' : ''}>${esc(desc)}</p>` : ''}</div>`;
  }
  function pass(rn, i) {
    const P = pal(), [A, B] = i % 2 ? [P.c2, P.c1] : [P.c1, P.c2], r = R(rn), id = `lp${rn}`, tx = `${r.en === r.venue ? '' : r.en.toUpperCase() + ' ★ '}${place(r).toUpperCase()} ★ `;
    return `<div class="lp" data-i="${i}" style="--pa:${A};--pi:${ink(A)};--pb:${B};--pbi:${ink(B)}"><div class="lpstrap"><span>${esc(tx.repeat(8))}</span></div>
      <div class="lpcard"><div class="lpf">${front(rn, i, A, B, id)}</div><div class="lpb">${back(rn, i, A)}</div></div><div class="lpclip"></div></div>`;
  }

  window.liveSlide = () => {
    const ko = S.lang === 'ko', list = S.live.slice().sort((a, b) => a - b), n = list.length;
    return {
      dur: 0, sel: true, live: true,
      html: () => `<div class="slide lps" style="background:var(--c3)">
        <div class="sl-title fadeup lpttl">${ko ? '그리고 직접 가서\n본 경기' : 'And you were\nthere'}</div>
        <div class="abs lpglobe"><div class="lpg"></div><div class="lppin"><i></i><i></i><svg viewBox="0 0 40 52" width="40" height="52"><path d="M20 51C8 34 2 28 2 19a18 18 0 0 1 36 0c0 9-6 15-18 32Z" fill="#fff"/><text x="20" y="27" text-anchor="middle" font-size="19" fill="#121214">★</text></svg></div></div>
        <div class="abs lpsun"></div><div class="abs lpstage">${list.map(pass).join('')}</div>
        <button class="lpbtn"></button></div>`,
      play(el, isStatic) {
        const vw = el.clientWidth || 360, vh = el.clientHeight || 640, xb = document.documentElement.classList.contains('xiab') ? 48 : 0;
        const top = 150, bot = 72 + xb, room = vh - top - bot, big = Math.max(.6, Math.min(1.3, room / H, (vw - 72) / W));
        const mainX = vw / 2 + Math.max(0, Math.min(24, (vw - W * big) / 2 - 20)); // 제목을 가리지 않게 목걸이를 살짝 오른쪽에
        const box = $('.lpglobe', el), btn = $('.lpbtn', el), title = $('.lpttl', el), sun = $('.lpsun', el);
        el._cts = []; const later = (f, ms) => el._cts.push(setTimeout(f, ms));
        const gs = Math.min(vw - 24, room, 400);
        Object.assign(box.style, { width: gs + 'px', height: gs + 'px', left: (vw - gs) / 2 + 'px', top: top + (room - gs) / 2 + 'px' });
        const gl = window.d3 ? globe($('.lpg', box), { selected: () => [], onTap: () => {}, label: () => '', still: true }) : null;
        const label = t => { btn.innerHTML = t; btn.classList.add('on'); };

        // 패스마다 위치(x,y,s)·흔들림(a)·회전(f)을 용수철처럼 움직임. f가 반 바퀴 넘을 때마다 앞뒷면이 바뀜
        const ps = $$('.lp', el).map((e, i) => ({ e, i, card: $('.lpcard', e), x: mainX, y: -H * big - 60, s: big, a: 0, f: 0, vx: 0, vy: 0, vs: 0, va: 0, vf: 0, tx: mainX, ty: -H * big - 60, ts: big, ta: 0, tf: 0, on: false, side: null }));
        const paint = p => {
          const c = Math.cos(p.f), sd = c >= 0 ? 'f' : 'b';
          const oy = -p.y / p.s - 60; // 화면 맨 위에 매달린 것처럼 그 점을 중심으로 흔들림
          p.e.style.transform = `translate(${(p.x - W / 2 * p.s).toFixed(2)}px,${p.y.toFixed(2)}px) scale(${p.s.toFixed(4)}) translate(${W / 2}px,${oy.toFixed(1)}px) rotate(${p.a.toFixed(3)}deg) translate(${-W / 2}px,${(-oy).toFixed(1)}px)`;
          p.card.style.transform = `scaleX(${Math.max(.03, Math.abs(c)).toFixed(4)})`;
          if (sd !== p.side) { p.side = sd; p.card.classList.toggle('bk', sd === 'b'); }
        };
        let last = 0, raf0 = 0;
        const frame = t => {
          if (!el.isConnected) return; const dt = Math.min(.032, (t - (last || t)) / 1000); last = t;
          for (const p of ps) { if (!p.on) continue;
            for (let k = 0; k < 2; k++) { const h2 = dt / 2, sp = (v, vv, tg, K, C) => { p[vv] += ((p[tg] - p[v]) * K - p[vv] * C) * h2; p[v] += p[vv] * h2; };
              const vx0 = p.vx; sp('x', 'vx', 'tx', 90, 16); sp('y', 'vy', 'ty', 120, 13); sp('s', 'vs', 'ts', 110, 18); sp('f', 'vf', 'tf', 95, 13);
              p.va += ((p.vx - vx0) * .09); sp('a', 'va', 'ta', 22, 1.5); }
            const keep = p.a; p.a += Math.sin(t / 900 + p.i * 1.7) * .7; paint(p); p.a = keep; }
          raf0 = requestAnimationFrame(frame);
        };
        const spin = p => { p.tf += Math.PI; p.va += p.i % 2 ? 14 : -14; sfx.whoosh(.09); later(() => sfx.pop(), 260); };

        const gather = () => {
          el.classList.add('fan'); box.classList.add('dim'); sun.classList.remove('on'); btn.classList.remove('on');
          const rows = n <= 3 ? 1 : n <= 8 ? 2 : n <= 15 ? 3 : 4, cols = Math.ceil(n / rows), gt = 112, ch = vh - gt - 168 - xb; // 제목은 아래로 내려가고 패스는 위에 걸림
          const s = Math.min(.74, n <= 3 ? (vw - 30) / (W * (1 + (n - 1) * .66)) : (vw - 24) / (W * (1 + (cols - 1) * .92)), ch / rows / H * (rows > 1 ? 1.06 : 1));
          ps.forEach((p, i) => { const row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), k = i % cols;
            const span = Math.min(W * s * (n <= 3 ? .82 : .98), inRow > 1 ? (vw - 26 - W * s) / (inRow - 1) : 0);
            const slack = Math.max(0, ch - rows * H * s);
            p.home = { x: vw / 2 + (k - (inRow - 1) / 2) * span, y: gt + row * (H * s + Math.min(14, slack / rows)) + (rows === 1 ? slack * .25 + (k % 2) * Math.min(56, slack * .5) : (k % 2) * 8), s, z: 40 - row * 10 + (k % 2) }; });
          title.textContent = ko ? `2026년,\n내가 모은 패스 ${n}장` : `My ${n} passes\nof 2026`;
        };
        const goHome = p => { p.tx = p.home.x; p.ty = p.home.y; p.ts = p.home.s; p.e.style.zIndex = p.home.z; p.up = false; };

        if (isStatic) {
          if (gl) gl.show(list[0]); $$('.gptip', box).forEach(x => x.remove()); box.classList.add('dim'); $('.lppin', el).style.display = 'none';
          if (n > 1) gather(); else { sun.style.background = 'var(--c2)'; sun.classList.add('on'); }
          ps.forEach(p => { p.e.classList.add('on'); if (n > 1) { goHome(p); p.x = p.tx; p.y = p.ty; p.s = p.ts; } else p.y = top; p.a = p.i % 2 ? 1.5 : -1.5; p.f = n <= 3 ? Math.PI : 0; paint(p); }); return;
        }
        ps.forEach(paint); raf0 = requestAnimationFrame(frame);

        const issue = i => {
          const p = ps[i]; box.classList.remove('dim', 'pinned'); sun.classList.remove('on'); btn.classList.remove('on');
          if (gl) gl.spinTo(list[i], 1700, i > 0, true); sfx.whoosh(.05);
          later(() => { box.classList.add('pinned'); beep(190, .16, .2); later(() => beep(1320, .22, .06), 70); }, 1600);
          later(() => { box.classList.add('dim'); p.on = true; p.e.classList.add('on'); p.ty = top; p.va = i % 2 ? -26 : 26; sun.style.background = i % 2 ? 'var(--c1)' : 'var(--c2)'; sun.classList.add('on'); sfx.whoosh(.09); later(() => { beep(1900, .05, .06); beep(2500, .09, .05); }, 330); }, 2250);
          later(() => { p.ready = true; label(ko ? '탭해서 뒷면 보기' : 'Tap to flip'); btn.onclick = e => { e.stopPropagation(); flip(p); }; }, 3150);
        };
        const flip = p => {
          if (!p.ready) return; spin(p); if (p.seen) return; p.seen = true; btn.classList.remove('on'); btn.onclick = null; const i = p.i;
          later(() => {
            if (n === 1) return el._done && el._done(6500);
            label(i < n - 1 ? `${ko ? '다음 패스' : 'Next pass'} <small>${i + 1}/${n}</small>` : (ko ? '패스 모아 보기' : 'See them all'));
            btn.onclick = e => { e.stopPropagation(); btn.onclick = null; btn.classList.remove('on'); p.ready = false;
              p.ty = -H * big - 80; sfx.whoosh(.06);
              if (i < n - 1) return later(() => issue(i + 1), 350);
              later(() => { gather(); ps.forEach((q, k) => { q.on = true; q.x = q.home.x; q.s = q.home.s; q.y = -H * q.home.s - 60; q.vx = q.vy = q.vs = 0; q.f = q.tf = 0; q.vf = 0; q.ty = q.y; paint(q); later(() => { goHome(q); q.va = (k % 2 ? -1 : 1) * 30; sfx.whoosh(.04); beep(523 * Math.pow(1.122, k * 2 % 9), .16, .06); later(() => beep(2300, .06, .035), 300); }, 120 + k * 170); });
                later(() => { ps.forEach(q => q.ready = true); el._done && el._done(7500); }, 900 + n * 170); }, 420); };
          }, 1000);
        };
        ps.forEach(p => p.e.onclick = e => { e.stopPropagation();
          if (!el.classList.contains('fan')) return flip(p); if (!p.ready) return;
          window.storyAutoPause && storyAutoPause(); const up = p.up; title.style.opacity = up ? '' : 0; title.style.animation = 'none';
          ps.forEach(q => { if (q.up) { goHome(q); q.tf += Math.PI; } });
          if (!up) { p.up = true; p.e.style.zIndex = 60; p.tx = vw / 2; p.ty = top; p.ts = big; spin(p); } else sfx.whoosh(.05); });
        later(() => issue(0), 350);
      }
    };
  };
})();
