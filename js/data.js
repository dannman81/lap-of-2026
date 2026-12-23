// 팀·드라이버·선택지 데이터
// 팔로워 수: 인스타그램, 2026년 12월 16~20일 기준 (instastatistics.com 일별 기록, 안토넬리는 dolphinradar와 교차 확인, 해밀턴은 dolphinradar)
// 맥라렌·레이싱불스·알핀·하스·아우디·윌리엄스·애스턴·캐딜락, 노리스·린드블라드·오콘·보르톨레토·휠켄베르크는 나연이 2026-12-21 인스타 앱에서 확인한 값
// 최종 순위·포인트: formula1.com 2026 Drivers/Teams standings, Yahoo Sports 최종 순위와 일치 확인

window.TEAMS = {
  mercedes: { ko: '메르세데스', en: 'Mercedes', c1: '#00D7B6', c2: '#C9D1D3', c3: '#071311', on: '#071311', logo: 'mercedes-w', pos: 1, pts: 736, fol: 17489344 },
  ferrari:  { ko: '페라리', en: 'Ferrari', c1: '#E8002D', c2: '#FFE14D', c3: '#1C0208', on: '#ffffff', logo: 'ferrari', pos: 2, pts: 545, fol: 21080923 },
  redbull:  { ko: '레드불', en: 'Red Bull', c1: '#2547A6', c2: '#FFC906', c3: '#0A1230', on: '#ffffff', logo: 'redbull', pos: 3, pts: 485, fol: 16083242 },
  mclaren:  { ko: '맥라렌', en: 'McLaren', c1: '#FF8000', c2: '#47C7FC', c3: '#16141A', on: '#16141A', logo: 'mclaren-w', pos: 4, pts: 484, fol: 16470000 },
  rb:       { ko: '레이싱 불스', en: 'Racing Bulls', c1: '#6692FF', c2: '#FF5A8C', c3: '#0B1030', on: '#0B1030', logo: 'rb-w', pos: 5, pts: 116, fol: 4137000 },
  alpine:   { ko: '알핀', en: 'Alpine', c1: '#1E8FE1', c2: '#FF87BC', c3: '#08132A', on: '#ffffff', logo: 'alpine-w', pos: 6, pts: 89, fol: 5017000 },
  haas:     { ko: '하스', en: 'Haas', c1: '#E6002B', c2: '#C8CBCF', c3: '#121214', on: '#ffffff', logo: 'haas-w', pos: 7, pts: 32, fol: 3776000 },
  audi:     { ko: '아우디', en: 'Audi', c1: '#F5333F', c2: '#C9CDD2', c3: '#0E0E10', on: '#ffffff', logo: 'audi-w', pos: 8, pts: 29, fol: 3870000 },
  williams: { ko: '윌리엄스', en: 'Williams', c1: '#1868DB', c2: '#64C4FF', c3: '#04122B', on: '#ffffff', logo: 'williams-w', pos: 9, pts: 16, fol: 5235000 },
  aston:    { ko: '애스턴 마틴', en: 'Aston Martin', c1: '#1F9E74', c2: '#CEDC00', c3: '#04201B', on: '#ffffff', logo: 'aston-w', pos: 10, pts: 7, fol: 5412000 },
  cadillac: { ko: '캐딜락', en: 'Cadillac', c1: '#EDEDED', c2: '#B89B5E', c3: '#0A0A0A', on: '#111111', logo: 'cadillac', pos: 11, pts: 0, fol: 3638000 }
};
window.TEAM_ORDER = ['mercedes','ferrari','redbull','mclaren','rb','alpine','haas','audi','williams','aston','cadillac'];
window.NEUTRAL = { c1: '#FFFFFF', c2: '#6A6A72', c3: '#121214', on: '#111111' };

// team: 주 소속(대타는 note). pos/pts: 최종 드라이버 순위
window.DRIVERS = {
  ANT: { n: 12, ko: '키미 안토넬리', en: 'Kimi Antonelli', last: 'ANTONELLI', team: 'mercedes', pos: 1, pts: 442, fol: 11273454 },
  RUS: { n: 63, ko: '조지 러셀', en: 'George Russell', last: 'RUSSELL', team: 'mercedes', pos: 3, pts: 294, fol: 9691449 },
  HAM: { n: 44, ko: '루이스 해밀턴', en: 'Lewis Hamilton', last: 'HAMILTON', team: 'ferrari', pos: 5, pts: 283, fol: 44627140 },
  LEC: { n: 16, ko: '샤를 르클레르', en: 'Charles Leclerc', last: 'LECLERC', team: 'ferrari', pos: 6, pts: 262, fol: 24365158 },
  VER: { n: 3, ko: '막스 베르스타펜', en: 'Max Verstappen', last: 'VERSTAPPEN', team: 'redbull', pos: 2, pts: 341, fol: 19770297 },
  HAD: { n: 6, ko: '이삭 하자르', en: 'Isack Hadjar', last: 'HADJAR', team: 'redbull', pos: 8, pts: 130, fol: 2120569 },
  NOR: { n: 1, ko: '랜도 노리스', en: 'Lando Norris', last: 'NORRIS', team: 'mclaren', pos: 4, pts: 284, fol: 12070000 },
  PIA: { n: 81, ko: '오스카 피아스트리', en: 'Oscar Piastri', last: 'PIASTRI', team: 'mclaren', pos: 7, pts: 200, fol: 6825425 },
  LAW: { n: 30, ko: '리암 로슨', en: 'Liam Lawson', last: 'LAWSON', team: 'rb', pos: 9, pts: 91, fol: 1687344, note: { ko: '레드불 대타 3경기', en: 'Red Bull stand-in ×3' } },
  LIN: { n: 41, ko: '아르비드 린드블라드', en: 'Arvid Lindblad', last: 'LINDBLAD', team: 'rb', pos: 11, pts: 38, fol: 1555000 },
  TSU: { n: 22, ko: '유키 츠노다', en: 'Yuki Tsunoda', last: 'TSUNODA', team: 'rb', pos: 20, pts: 1, fol: 0, note: { ko: '대타 3경기', en: '3 races as stand-in' } },
  GAS: { n: 10, ko: '피에르 가슬리', en: 'Pierre Gasly', last: 'GASLY', team: 'alpine', pos: 10, pts: 54, fol: 6207256 },
  COL: { n: 43, ko: '프랑코 콜라핀토', en: 'Franco Colapinto', last: 'COLAPINTO', team: 'alpine', pos: 12, pts: 35, fol: 6305386 },
  BEA: { n: 87, ko: '올리 베어먼', en: 'Oliver Bearman', last: 'BEARMAN', team: 'haas', pos: 13, pts: 24, fol: 4195192 },
  OCO: { n: 31, ko: '에스테반 오콘', en: 'Esteban Ocon', last: 'OCON', team: 'haas', pos: 17, pts: 7, fol: 3072000, note: { ko: '미국 GP까지', en: 'Until US GP' } },
  HIR: { n: 50, ko: '료 히라카와', en: 'Ryo Hirakawa', last: 'HIRAKAWA', team: 'haas', pos: 21, pts: 1, fol: 0, note: { ko: '멕시코시티 GP 1경기', en: 'Mexico City GP only' } },
  CAM: { n: 51, ko: '하파엘 카마라', en: 'Rafael Câmara', last: 'CÂMARA', team: 'haas', pos: 25, pts: 0, fol: 0, note: { ko: '상파울루 GP부터', en: 'From São Paulo GP' } },
  BOR: { n: 5, ko: '가브리엘 보르톨레토', en: 'Gabriel Bortoleto', last: 'BORTOLETO', team: 'audi', pos: 14, pts: 15, fol: 2815000 },
  HUL: { n: 27, ko: '니코 휠켄베르크', en: 'Nico Hülkenberg', last: 'HÜLKENBERG', team: 'audi', pos: 15, pts: 14, fol: 3027000 },
  SAI: { n: 55, ko: '카를로스 사인츠', en: 'Carlos Sainz', last: 'SAINZ', team: 'williams', pos: 16, pts: 11, fol: 12418822 },
  ALB: { n: 23, ko: '알렉스 알본', en: 'Alex Albon', last: 'ALBON', team: 'williams', pos: 19, pts: 5, fol: 4618872 },
  ALO: { n: 14, ko: '페르난도 알론소', en: 'Fernando Alonso', last: 'ALONSO', team: 'aston', pos: 18, pts: 7, fol: 7883825 },
  STR: { n: 18, ko: '랜스 스트롤', en: 'Lance Stroll', last: 'STROLL', team: 'aston', pos: 22, pts: 0, fol: 1746752 },
  PER: { n: 11, ko: '세르히오 페레즈', en: 'Sergio Pérez', last: 'PÉREZ', team: 'cadillac', pos: 24, pts: 0, fol: 8526553 },
  BOT: { n: 77, ko: '발테리 보타스', en: 'Valtteri Bottas', last: 'BOTTAS', team: 'cadillac', pos: 23, pts: 0, fol: 5725400 }
};

// 11번 올해의 오버테이크: F1 팬 투표 '이달의 오버테이크' 수상작 6개 + '올해의 오버테이크' 우승작
// 상황 설명은 2개 이상 출처로 교차 확인 (F1 공식 리포트·영상, Motorsport.com, PlanetF1, GPblog, RacingNews365, GP33, Bahia.ba 등)
window.OVERTAKES = [
  { id: 'o1', d: 'LEC', ko: '3월 수상 · 일본 GP', en: 'March winner · Japanese GP', tko: '러셀을 1번 코너 바깥쪽으로', ten: 'Around the outside of Russell',
    dko: '경기 막판 3위 싸움. 러셀에게 자리를 내준 뒤 1번 코너 바깥쪽으로 다시 돌아 나가 포디움을 지켜냈어요 (최종 3위)', den: 'Late fight for P3: retook the place from Russell around the outside of Turn 1 to seal the podium' },
  { id: 'o2', d: 'PIA', ko: '5월 수상 · 캐나다 GP 스프린트', en: 'May winner · Canadian GP Sprint', tko: '마지막 랩에 해밀턴 추월', ten: 'Last-lap pass on Hamilton',
    dko: '첫 랩에 해밀턴에게 4위를 뺏겼다가, 스프린트 마지막 랩 마지막 시케인에서 과감하게 파고들어 4위를 되찾았어요', den: 'Lost P4 to Hamilton on lap 1, then took it back with a forceful move at the final chicane on the very last lap' },
  { id: 'o3', d: 'VER', ko: '6월 수상 · 오스트리아 GP', en: 'June winner · Austrian GP', tko: '해밀턴과 2위 싸움', ten: 'P2 battle with Hamilton',
    dko: '해밀턴과 나란히 고속 구간을 몇 번이나 달린 접전. 한 번은 그래블로 밀려났지만 다시 붙어 끝내 해밀턴을 넘어섰고, 우승자 러셀 바로 뒤 2위로 마무리', den: 'Wheel-to-wheel with Hamilton through the sweeps, pushed onto the gravel once, then made it stick. Finished P2 behind Russell' },
  { id: 'o4', d: 'VER', ko: '7월 수상 · 헝가리 GP', en: 'July winner · Hungarian GP', tko: '해밀턴을 늦은 브레이킹으로', ten: 'Late-braking Hamilton',
    dko: '해밀턴이 먼저 피트인해 언더컷으로 앞섰지만, 바로 1번 코너 안쪽으로 늦게 브레이크를 밟아 3위를 되찾았어요. 둘 다 하드 타이어, 최종 2위', den: 'Hamilton undercut him in the stops, but Max dived down the inside at Turn 1 under late braking to retake P3. Finished P2' },
  { id: 'o5', d: 'TSU', ko: '9월 수상 · 네덜란드 GP', en: 'September winner · Dutch GP', tko: '가슬리와 나란히 달린 추월', ten: 'Side by side with Gasly',
    dko: '레이싱 불스 대타로 나선 경기, 좁은 잔드보르트에서 가슬리 바깥쪽으로 붙은 뒤 4·5번 코너에서 안쪽으로 파고들었어요. FIA 올해의 액션상도 받음', den: 'Racing Bulls stand-in: went round the outside of Gasly then cut back inside through Turns 4-5. Also won the FIA Action of the Year' },
  { id: 'o6', d: 'VER', ko: '10월 수상 · 바레인 GP (세팡)', en: 'October winner · Bahrain GP (Sepang)', tko: '재출발에서 안토넬리 추월', ten: 'Restart move on Antonelli',
    dko: '초반 세이프티카 재출발 때 1번 코너 바깥쪽으로 안토넬리를 돌아 나갔고, 이 경기가 페르스타펜의 시즌 첫 우승이 됐어요', den: 'At the early safety car restart he swept round the outside of Antonelli at Turn 1 on his way to his first win of 2026' },
  { id: 'o7', d: 'CAM', ko: '올해의 오버테이크 우승 · 아부다비 GP', en: 'Overtake of the Season · Abu Dhabi GP', tko: '마지막 랩 더블 추월', ten: 'Final-lap double pass', winner: true,
    dko: '마지막 랩 15위 싸움. 알론소가 6번 코너에서 밀려난 틈에 알본과 알론소를 9번 코너 전까지 한 번에 제쳤어요. 중계에는 안 잡혀 SNS 영상으로 알려진 추월', den: 'Final lap, fighting for P15: after Alonso ran wide at Turn 6, he passed Albon and Alonso before Turn 9. Missed by the TV feed, found later on social media' }
];

// 12번 팀 라디오 17개 (cat: joy/fun/rage)
window.RADIOS = [
  { id: 'r1', d: 'VER', cat: 'joy', q: 'What a beautiful fairytale, mate, you have just summed up the last 11 years.', ko: '정말 아름다운 동화 같아. 지난 11년을 한 번에 담아냈네.', who: { ko: '람비아세 → 페르스타펜 · 아부다비 GP', en: 'Lambiase → Verstappen · Abu Dhabi GP' } },
  { id: 'r4', d: 'ANT', cat: 'joy', q: 'Get in there Kimi! Champion of the world!', ko: '해냈어 키미! 월드 챔피언이야!', who: { ko: '보노 → 안토넬리 · 멕시코시티 GP', en: 'Bono → Antonelli · Mexico City GP' } },
  { id: 'r18', d: 'HAM', cat: 'joy', q: 'Thank you so much. You helped me achieve this dream and I just can\'t thank you enough.', ko: '정말 고마워. 너희 덕분에 이 꿈을 이뤘어. 아무리 고마워해도 모자라.', who: { ko: '해밀턴 · 바르셀로나 GP 페라리 첫 우승', en: 'Hamilton · Barcelona GP, first Ferrari win' } },
  { id: 'r24', d: 'GAS', cat: 'joy', q: "Let's go, let's go! I've been waiting for that one!", ko: '가자, 가자! 이 순간만 기다렸어!', who: { ko: '가슬리 · 이탈리아 GP 예선, 첫 폴포지션', en: 'Gasly · Italian GP qualifying, first pole' } },
  { id: 'r25', d: 'LEC', cat: 'joy', q: 'Finally!', ko: '드디어!', who: { ko: '르클레르 · 영국 GP 우승', en: 'Leclerc · British GP win' } },
  { id: 'r26', d: 'NOR', cat: 'joy', q: 'Beautiful. The car was unbelievable today. Well done, guys. Incredible. We\'re flying!', ko: '최고야. 오늘 차 진짜 말도 안 됐어. 다들 잘했어. 대단해. 우리 날아다니고 있어!', who: { ko: '노리스 · 헝가리 GP 우승', en: 'Norris · Hungarian GP win' } },
  { id: 'r6', d: 'LEC', cat: 'fun', q: 'This is like the mushroom in Mario Kart.', ko: '이거 마리오카트 버섯 같네.', who: { ko: '르클레르 · 호주 GP', en: 'Leclerc · Australian GP' } },
  { id: 'r7', d: 'RUS', cat: 'fun', q: "Ciao, ciao! He's called Giorgio!", ko: '차오, 차오! 새 엔지니어 이름은 조르조야!', who: { ko: '러셀 · 싱가포르 스프린트, 안토넬리의 새 엔지니어인 척', en: 'Russell · Singapore Sprint, posing as Antonelli\'s new engineer' } },
  { id: 'r8', d: 'ANT', cat: 'fun', q: 'Kimi, concentrate on the driving, please, and not on the radio moaning.', ko: '키미, 무전으로 투덜대지 말고 운전에 집중해.', who: { ko: '볼프 → 안토넬리 · 캐나다 GP 주말', en: 'Wolff → Antonelli · Canadian GP weekend' } },
  { id: 'r10', d: 'HAM', cat: 'fun', q: 'Damn, I wish you had given me that information.', ko: '아, 그 얘기를 미리 해줬으면 좋았잖아.', who: { ko: '해밀턴 · 라스베이거스 FP2', en: 'Hamilton · Las Vegas FP2' } },
  { id: 'r27', d: 'VER', cat: 'fun', q: "That means flat-out, right? Past the car? ... I'm joking.", ko: '그럼 풀스로틀로 가도 된다는 거지? 사고 난 차 옆을 지나갈 때도? …농담이야.', who: { ko: '페르스타펜 · 오스트리아 GP, 러셀의 노란 깃발 폴 저격', en: "Verstappen · Austrian GP, jab at Russell's yellow-flag pole" } },
  { id: 'r28', d: 'VER', cat: 'fun', q: 'I am supposed to be on your side, Max.', ko: '막스, 난 네 편이라고.', who: { ko: '람비아세 → 페르스타펜 · 중국 GP', en: 'Lambiase → Verstappen · Chinese GP' } },
  { id: 'r22', d: 'PIA', cat: 'rage', q: 'Stop telling me to f**king be careful.', ko: '조심하라는 소리 좀 그만해.', who: { ko: '피아스트리 · 라스베이거스 GP, 노리스와 배틀 중', en: 'Piastri · Las Vegas GP, battling Norris' } },
  { id: 'r15', d: 'PIA', cat: 'rage', q: 'Get out of the f**king way, you idiot! Oh my God.', ko: '좀 비켜, 이 바보야! 세상에.', who: { ko: '피아스트리 · 헝가리 GP', en: 'Piastri · Hungarian GP' } },
  { id: 'r21', d: 'BEA', cat: 'rage', q: 'What an idiot, man. That was so stupid from Esteban.', ko: '진짜 바보네. 에스테반 방금 너무 멍청했어.', who: { ko: '베어먼 · 모나코 FP1, 팀메이트 오콘에게', en: 'Bearman · Monaco FP1, at teammate Ocon' } },
  { id: 'r17', d: 'STR', cat: 'rage', q: 'What the f*** are we doing man?!', ko: '우리 대체 뭐 하는 거야?!', who: { ko: '스트롤 · 카타르 FP1', en: 'Stroll · Qatar FP1' } },
  { id: 'r16', d: 'HAD', cat: 'rage', q: 'What happened to that idiot? Ha!', ko: '그 바보 어떻게 됐어? 하!', who: { ko: '하자르 · 일본 GP', en: 'Hadjar · Japanese GP' } },
  { id: 'r29', d: 'LAW', cat: 'rage', q: "Last f***ing time I'm listening, man.", ko: '내가 말 듣는 건 진짜 이번이 마지막이야.', who: { ko: '로슨 · 오스트리아 GP, 팀 오더와 달리 린드블라드에게 추월당한 뒤', en: 'Lawson · Austrian GP, after Lindblad passed him despite team orders' } }
];

// 16가지 팬 유형: L/F · R/H · A/P · N/S
window.FAN_TYPES = {
  LRAN: { ko: '피트월 상주러', en: 'Pit Wall Resident', dko: '새벽 3시에도 팀 라디오를 받아 적는 사람', den: 'Taking notes on team radio at 3AM', ch: 'headset' },
  LRAS: { ko: '아침형 순정파', en: 'Morning Loyalist', dko: '생중계 보다 잠들어도 마음은 늘 그 팀', den: 'Falls asleep live, but the heart never leaves', ch: 'sun' },
  LRPN: { ko: '결승전 수호천사', en: 'Race Day Guardian Angel', dko: '중요한 경기엔 반드시 밤을 새우는 사람', den: 'Pulls an all-nighter for the big ones', ch: 'halo' },
  LRPS: { ko: '마음만은 그리드', en: 'On the Grid at Heart', dko: '자주는 못 봐도 볼 땐 진심', den: "Doesn't watch every race, but means it", ch: 'cloud' },
  LHAN: { ko: '올빼미 아카이버', en: 'Night Owl Archivist', dko: '새벽에 하이라이트를 정주행하는 사람', den: 'Binges highlights before dawn', ch: 'owl' },
  LHAS: { ko: '스포 차단 장인', en: 'Spoiler Dodger', dko: '결과를 모른 채 하이라이트로 직행', den: 'Straight to highlights, zero spoilers', ch: 'blind' },
  LHPN: { ko: '밤샘 팬보이·팬걸', en: 'All-nighter Superfan', dko: '응원 팀 경기만 골라 밤을 새우는 사람', den: "Stays up only for their team's races", ch: 'moon' },
  LHPS: { ko: '조용한 수호자', en: 'Quiet Guardian', dko: '티는 안 내도 은근 다 알고 있는 사람', den: 'Low-key, but knows everything', ch: 'shield' },
  FRAN: { ko: '패독 마당발', en: 'Paddock Socialite', dko: '모든 팀, 모든 경기를 다 챙기는 사람', den: 'Every team, every race', ch: 'cape' },
  FRAS: { ko: '브런치 레이서', en: 'Brunch Racer', dko: '생중계 감성은 아침에 즐기는 사람', den: 'Live-race vibes, served with breakfast', ch: 'croissant' },
  FRPN: { ko: '드라마 헌터', en: 'Drama Hunter', dko: '재밌을 것 같은 경기만 골라 밤새는 사람', den: 'Stays up for the spicy ones', ch: 'popcorn' },
  FRPS: { ko: '주말 드라이버', en: 'Weekend Driver', dko: '여유될 때 생중계를 즐기는 사람', den: 'Live when life allows', ch: 'car' },
  FHAN: { ko: '데이터 덕후', en: 'Data Nerd', dko: '새벽에 전 경기 분석 영상까지 보는 사람', den: 'Analysis videos for every race, at night', ch: 'graph' },
  FHAS: { ko: '출근길 요약러', en: 'Commute Recapper', dko: '아침 지하철에서 하이라이트를 챙기는 사람', den: 'Highlights on the morning commute', ch: 'earbuds' },
  FHPN: { ko: '밈 수집가', en: 'Meme Collector', dko: '새벽에 클립과 밈을 모으는 사람', den: 'Collects clips and memes at night', ch: 'laugh' },
  FULL: { ko: '풀 레이스 디스턴스', en: 'Full Race Distance', dko: '연습주행부터 체커기까지, 한 바퀴도 놓치지 않은 사람', den: 'From FP1 to the chequered flag, never missed a lap', ch: 'trophy', hidden: true },
  FHPS: { ko: '자유로운 관람객', en: 'Free Spirit', dko: '내키는 대로 가볍게 즐기는 사람', den: 'Enjoys it however, whenever', ch: 'balloon' }
};

window.WORDS = [
  { ko: '롤러코스터', en: 'Rollercoaster', e: '🎢' }, { ko: '성장통', en: 'Growing pains', e: '🌱' },
  { ko: '기다림', en: 'Waiting', e: '⏳' }, { ko: '반전', en: 'Plot twist', e: '🔄' },
  { ko: '새벽', en: 'Dawn', e: '🌙' }, { ko: '설렘', en: 'Butterflies', e: '💓' },
  { ko: '눈물', en: 'Tears', e: '😭' }, { ko: '도파민', en: 'Dopamine', e: '⚡' },
  { ko: '해피엔딩', en: 'Happy ending', e: '🏆' }, { ko: '인내심', en: 'Patience', e: '🧘' },
  { ko: '짝사랑', en: 'Unrequited love', e: '💔' }, { ko: '레전드', en: 'Legendary', e: '✨' }
];

// 한국 시간 자정 이후 출발한 경기 (라운드 번호). F1 공식 2026 출발 시간 + The Race 영국 시간 교차 확인
// 마이애미·캐나다·미국·멕시코시티 05:00, 상파울루 02:00, 카타르 01:00 (KST). 라스베이거스는 일요일 13:00 KST라 제외
window.DAWN = [4, 5, 18, 19, 20, 22];

// 올해의 드라이버 카드 설명 (2곳 이상 교차검증, 좋은 쪽으로) — 초안 v1
window.DRV_BLURB = {
  ANT: '19살에 시작한 두 번째 시즌, 10승·포디움 18번을 쌓으며 2위와 100점 넘게 차이를 벌렸어요. 홈그랑프리 몬자에서는 19번째 그리드에서 출발해 우승하는 명장면을 만들었고, 멕시코에서 4경기를 남기고 챔피언을 확정했어요. F1 역사상 가장 어린 월드 챔피언, 앞으로가 더 기대되는 시즌이었어요.',
  RUS: '개막전 호주 우승으로 기분 좋게 시작했지만, 이후 머신 트러블과 불운이 겹치며 커리어에서 가장 힘든 시즌을 보냈어요. 그래도 오스트리아와 아제르바이잔에서 다시 정상에 올라 3승을 거뒀고, 294점으로 종합 3위를 지켜냈어요. 팀메이트의 챔피언 등극을 진심으로 축하하며 2027을 다짐한, 다시 일어설 모습이 기대되는 한 해였어요.',
  HAM: '바르셀로나에서 3스톱 전략으로 그토록 기다리던 페라리 첫 우승을 따냈고, 멕시코에서는 페라리 첫 폴포지션까지 잡았어요. 포디움 7번으로 팀메이트보다 많은 점수를 쌓으며 종합 5위에 올랐어요. 빨간 레이싱 슈트가 완전히 자리 잡은, 꿈이 이뤄진 시즌이었어요.',
  LEC: '시즌 중반 머신과 씨름하며 팀메이트 해밀턴에게 포인트에서 밀린, 쉽지 않은 시즌이었어요. 그래도 실버스톤에서 영국 GP 우승을 차지했고, 스파·싱가포르·오스틴에서 2위를 하며 포디움 6번을 올렸어요. 언제든 우승을 노릴 수 있는 스피드는 여전하다는 걸 보여준 시즌이었어요.',
  VER: '시즌 초반엔 차가 느려 고생했지만, 끝까지 포기하지 않고 팀과 함께 차를 끌어올렸어요. 마지막 11경기에서 포디움 10번에 5승을 몰아쳤고, 세팡·싱가포르·멕시코·라스베이거스·아부다비에서 우승하며 종합 2위까지 올라왔어요. 역시 막스라는 말이 절로 나온 후반기였어요.',
  HAD: '레드불 첫 시즌에 모나코·아제르바이잔·상파울루에서 포디움 3번을 올렸고, 퀄리파잉에서는 팀메이트 베르스타펜을 여러 번 앞섰어요. 손목 부상으로 3경기를 쉬었지만, 돌아와서 더 강해졌어요. 마지막 아부다비에서 커리어 첫 폴포지션을 잡으며 최고의 마무리를 했어요.',
  NOR: '시즌 초반엔 머신 트러블로 고전했지만, 헝가리에서 시즌 첫 승을 거두며 반격을 시작했어요. 이어서 잔드보르트에서 우승했고, 빗속의 인터라고스에서도 우승하며 3승을 거뒀어요. 디펜딩 챔피언다운 집념으로 종합 4위까지 끌어올린 시즌이었어요.',
  PIA: '쉽지 않은 시즌이었지만 일본에서 첫 스틴트를 선두로 이끌며 2위로 포디움에 올랐고, 마이애미에서도 3위를 했어요. 헝가리에서는 선두를 달리며 우승을 노리기도 했어요. 마지막 라스베이거스·카타르·아부다비에서 3연속 포디움을 해내며 2027을 기대하게 하는 마무리를 지었어요.',
  LAW: '23경기 중 16경기에서 포인트를 따내며 커리어 최고의 시즌을 보냈어요. 캐나다·모나코·바르셀로나로 이어진 상승세가 특히 빛났고, 레드불 대타로도 3경기를 뛰었어요. 상위 4팀 밖에서 가장 높은 종합 9위, 확실하게 성장을 증명한 한 해였어요.',
  LIN: '데뷔전 호주에서 8위로 바로 포인트를 따내며 강렬하게 등장한 신인이에요. 팀메이트 로슨에게 포인트에서 밀리며 아쉬운 순간도 있었지만, 시즌 중반에는 꾸준히 포인트를 쌓으며 여러 번 팽팽한 배틀을 보여줬어요. 첫 시즌부터 가능성을 확실히 보여준 한 해였어요.',
  TSU: '시즌 중반 레이싱 불스에서 로슨 대신 3경기를 뛰었어요. 짧은 기회였지만 몬자에서 10위로 포인트를 따내며 실력을 보여줬어요. 언제든 준비된 드라이버라는 걸 증명한 시즌이었어요.',
  GAS: '몬자에서 모두를 놀라게 한 깜짝 폴포지션을 잡았고, 라스베이거스에서는 포디움을 노리며 5위로 시즌 베스트를 기록했어요. 시즌 내내 팀의 기준이 되는 드라이버로 활약했어요. 알핀을 이끈 든든한 에이스였어요.',
  COL: '팀메이트 가슬리에게 밀리며 쉽지 않은 첫 풀시즌이었지만, 9번 포인트를 따냈고 캐나다와 라스베이거스에서 커리어 최고 기록인 6위를 해냈어요. 시즌 내내 경험을 쌓으며 한 단계씩 성장했어요. 팬들의 응원을 받으며 첫 풀시즌을 완주한 의미 있는 한 해였어요.',
  BEA: '개막전 호주 7위, 중국 5위로 시즌을 힘차게 시작했어요. 팀메이트보다 세 배 넘는 포인트를 쌓으며 하스의 에이스로 자리 잡았어요. 마지막 아부다비에서 10위로 포인트를 따내 하스의 컨스트럭터 7위를 지켜낸, 해결사 같은 시즌이었어요.',
  OCO: '팀메이트 베어먼에게 밀리며 힘든 시즌을 보냈고, 시즌 막바지에 하스를 먼저 떠나게 됐어요. 그래도 일본·모나코·아제르바이잔에서 포인트를 따냈고, 아제르바이잔에서는 8위로 시즌 베스트를 기록했어요. "아직 끝나지 않았다"며 F1에 남겠다는 그의 다음 도전을 응원하게 되는 시즌이었어요.',
  HIR: '32살의 나이에 멕시코시티 GP에서 꿈에 그리던 F1 데뷔를 했어요. 데뷔전에서 10위로 포인트까지 따내며 기회를 제대로 잡았어요. 포기하지 않으면 꿈은 이뤄진다는 걸 보여준 감동적인 데뷔였어요.',
  CAM: '시즌 마지막 4경기에서 하스 시트를 받아 F1에 데뷔했어요. 짧은 시간이었지만 F1 무대에서 귀중한 경험을 쌓았어요. 2027 시즌을 기대하게 만드는 브라질의 새 얼굴이에요.',
  BOR: '기대했던 만큼 큰 도약은 아니었지만, 아우디 첫 시즌에 Q3 진출 5번을 해냈고 실버스톤·스파·멕시코에서 8위를 기록했어요. 베테랑 팀메이트 휠켄베르크와 대등한 승부를 펼쳤어요. 아우디의 새 출발을 함께하며 한 단계 성장한 시즌이었어요.',
  HUL: '헝가리에서 자신의 시즌 첫 포인트를 따냈고, 싱가포르에서는 메르세데스의 러셀을 끝까지 막아내며 8위로 들어왔어요. 새로 출발한 아우디에 경험을 더한 든든한 맏형이었어요. 베테랑의 노련함이 빛난 시즌이었어요.',
  SAI: '다섯 번 포인트를 따내며 윌리엄스의 기둥 역할을 했고, 라스베이거스에서는 8위로 시즌 베스트를 기록했어요. 쉽지 않은 차로도 꾸준히 좋은 주행을 보여줬어요. 묵묵히 팀을 이끈 믿음직한 시즌이었어요.',
  ALB: '새 규정 적응에 애를 먹으며 운도 따르지 않은 힘든 시즌이었지만, 마이애미 10위와 모나코 8위로 소중한 포인트를 챙겼어요. 시즌 막판 멕시코시티에서는 11위로 들어오며 포인트 바로 앞까지 갔어요. 2027이 더 기대되는 시즌이었어요.',
  ALO: '쉽지 않은 머신으로도 모나코·잔드보르트·세팡에서 포인트를 따냈어요. 빗속의 인터라고스에서는 Q3에 오르며 여전한 빗길 실력을 보여줬어요. 어떤 차에서도 최선을 끌어내는 베테랑의 품격이 빛난 시즌이었어요.',
  STR: '힘든 머신으로도 시즌을 끝까지 달렸고, 세팡에서 열린 바레인 GP에서 12위로 시즌 베스트를 기록했어요. 어려운 시즌 속에서도 애스턴마틴과 함께 23경기에 모두 출전했어요. 다음 시즌 반등이 기대되는 한 해였어요.',
  PER: '한 번도 포인트를 따지 못한 어려운 시즌이었지만, 신생팀 캐딜락의 역사적인 첫 시즌을 함께했어요. 그리드 맨 뒤의 차로도 모나코에서 10위로 결승선을 통과했고, 페널티로 포인트는 놓쳤지만 경험의 힘을 보여줬어요. 새 팀의 첫걸음을 든든하게 이끈 베테랑의 시즌이었어요.',
  BOT: '포인트 없이 끝난 힘든 시즌이었지만, 캐딜락의 역사적인 첫 시즌을 함께 개척했어요. 시즌 중반에는 5경기 연속으로 퀄리파잉에서 팀메이트를 앞서기도 했어요. 다시 F1 그리드로 돌아와 새 팀과 함께 첫 시즌을 완주한 의미 있는 한 해였어요.'
};

window.DRV_SHORT={"ANT": "10승, 몬자 19번 그리드 우승, 역대 최연소 월드 챔피언", "RUS": "힘든 한 해에도 3승, 종합 3위를 지켜낸 시즌", "HAM": "페라리 첫 우승과 첫 폴, 꿈이 이뤄진 시즌", "LEC": "쉽지 않았지만 실버스톤 우승과 포디움 6번", "VER": "후반 11경기 5승, 역시 막스였던 역주행 시즌", "HAD": "레드불 첫해 포디움 3번, 첫 폴로 멋진 마무리", "NOR": "헝가리·잔드보르트·인터라고스 3승, 끝까지 싸운 챔피언", "PIA": "시즌 막판 3연속 포디움, 2027이 기대되는 마무리", "LAW": "16경기 포인트, 커리어 최고의 종합 9위", "LIN": "데뷔전부터 포인트, 가능성을 증명한 신인", "TSU": "짧은 기회에도 몬자에서 포인트, 준비된 드라이버", "GAS": "몬자 깜짝 폴, 알핀을 이끈 에이스", "COL": "커리어 최고 6위 두 번, 한 단계 성장한 첫 풀시즌", "BEA": "하스의 에이스, 컨스트럭터 7위를 지킨 해결사", "OCO": "힘든 시즌 속 아제르바이잔 8위, 다음 도전을 응원해", "HIR": "32살 데뷔전에서 포인트, 꿈을 이룬 감동 데뷔", "CAM": "시즌 막판 데뷔, 2027이 기대되는 새 얼굴", "BOR": "Q3 5번, 아우디와 함께 성장한 시즌", "HUL": "싱가포르 8위, 노련함이 빛난 맏형", "SAI": "라스베이거스 8위, 묵묵히 팀을 이끈 기둥", "ALB": "모나코 8위, 2027이 더 기대되는 시즌", "ALO": "빗속 Q3, 어떤 차로도 빛난 베테랑", "STR": "23경기 모두 출전, 반등이 기대되는 한 해", "PER": "캐딜락 첫 시즌을 이끈 든든한 베테랑", "BOT": "캐딜락과 함께 개척한 의미 있는 복귀 시즌"};
