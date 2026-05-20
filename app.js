const db = {
  teams: [
    {id:'t1',name:'Barcelona FC'}, {id:'t2',name:'Real Vardrid'},
    {id:'t3',name:'Liverpool'}, {id:'t4',name:'PSG'}
  ],
  players: [
    // ⭐ FC BARCELONA (t1)
    {id:'p1',team:'t1',name:'Bektur Junusbaev',position:'Forward',rating:100,age:17,photo:'https://s.france24.com/media/display/451ed2b8-eed6-11ea-afdd-005056bf87d6/w:1280/p:4x3/messi-1805.jpg',bio:'Лучший игрок мира.',stats:{pac:100,sho:100,pas:100,drb:100,def:100,phy:100}},
    {id:'p1',team:'t1',name:'Robert Lewandowski',position:'Forward',rating:91,age:35,photo:'https://s-cdn.sportbox.ru/images/styles/upload/fp_fotos/8d/df/b10870ed893cfe7789d621e94967e23866f479a4c79de586053250.jpg',bio:'Элитный форвард, мастер завершения.',stats:{pac:78,sho:92,pas:75,drb:85,def:45,phy:84}},
    {id:'p2',team:'t1',name:'Pedri',position:'Midfielder',rating:88,age:21,photo:'https://pictures.by.trbna.com/image/a177ebcb-96c0-41e6-be27-132ffccd3621?width=1920&quality=70',bio:'Креативный плеймейкер мирового уровня.',stats:{pac:78,sho:72,pas:90,drb:89,def:65,phy:70}},
    {id:'p3',team:'t1',name:'Ronald Araújo',position:'Defender',rating:86,age:25,photo:'https://s-cdn.sportbox.ru/images/styles/upload/fp_fotos/c6/0f/7646951229d2be01cc74b40679ff1e0e6782da02a0943423359150.jpg',bio:'Очень надёжный и мощный защитник.',stats:{pac:82,sho:45,pas:60,drb:65,def:88,phy:90}},
    {id:'p4',team:'t1',name:'Marc-André ter Stegen',position:'Goalkeeper',rating:89,age:32,photo:'https://s-cdn.sportbox.ru/images/styles/1200-auto/fp_fotos/ea/1c/43d0e2d5808a16ce8ff5d82077fbb5bf6814b349c697b922307526.jpg',bio:'Один из лучших вратарей.',stats:{pac:45,sho:30,pas:70,drb:60,def:90,phy:70}},

    // ⭐ REAL MADRID (t2)
    {id:'p13',team:'t2',name:'Kylian Mbappé',position:'Forward',rating:92,age:26,photo:'https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2025/6/18/e930f23cf37a45ca88b2ec11010d7d58',bio:'Самый быстрый игрок мира.',stats:{pac:99,sho:91,pas:82,drb:94,def:36,phy:78}},
    {id:'p5',team:'t2',name:'Vinícius Júnior',position:'Forward',rating:90,age:24,photo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-rrsXSZghb0Ah05AD_UA0JCLb7ViQBG6DRg&s',bio:'Безумная скорость и дриблинг.',stats:{pac:97,sho:84,pas:74,drb:95,def:32,phy:70}},
    {id:'p6',team:'t2',name:'Jude Bellingham',position:'Midfielder',rating:91,age:21,photo:'https://sun9-55.userapi.com/s/v1/ig2/MR8P8umzfjPZyHNi38nQqPqJ7NuqnOpiHZVQuEmMIB9oho1JvDxgo-sxISvsDA4Lx5hFK-AptXwKQRCvgRgHm9Ph.jpg?quality=95&as=32x40,48x60,72x90,108x135,160x200,240x300,360x450,480x600,540x675,640x800,720x900,736x920&from=bu&cs=640x0',bio:'Суперзвезда, игрок-бокс ту бокс.',stats:{pac:84,sho:86,pas:88,drb:90,def:76,phy:86}},
    {id:'p7',team:'t2',name:'Antonio Rüdiger',position:'Defender',rating:87,age:31,photo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT43Ag76AQUSA3VNLwh7uA-we0ZpHpFPocz2w&s',bio:'Очень агрессивный и быстрый защитник.',stats:{pac:79,sho:48,pas:72,drb:70,def:89,phy:90}},
    {id:'p8',team:'t2',name:'Thibaut Courtois',position:'Goalkeeper',rating:90,age:33,photo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTakVn1uZnB1lIxil19pPHzfny88UL5qCTCfQ&s',bio:'Один из лучших голкиперов мира.',stats:{pac:42,sho:30,pas:70,drb:60,def:92,phy:70}},

    // ⭐ LIVERPOOL (t3)
    {id:'p9',team:'t3',name:'Mohamed Salah',position:'Forward',rating:90,age:32,photo:'https://source.unsplash.com/featured/?salah,football',bio:'Острый и быстрый нападающий.',stats:{pac:92,sho:88,pas:80,drb:90,def:45,phy:75}},
    {id:'p10',team:'t3',name:'Virgil van Dijk',position:'Defender',rating:89,age:33,photo:'https://source.unsplash.com/featured/?vandijk,football',bio:'Лидер обороны, невероятная физика.',stats:{pac:71,sho:60,pas:72,drb:70,def:91,phy:92}},
    {id:'p11',team:'t3',name:'Trent A.Arnold',position:'Defender',rating:87,age:26,photo:'https://source.unsplash.com/featured/?trent,football',bio:'Лучший правый защитник по пасам.',stats:{pac:76,sho:68,pas:92,drb:82,def:75,phy:72}},
    {id:'p12',team:'t3',name:'Alisson Becker',position:'Goalkeeper',rating:90,age:32,photo:'https://source.unsplash.com/featured/?alisson,goalkeeper',bio:'Спокойный и надёжный вратарь.',stats:{pac:45,sho:32,pas:75,drb:65,def:90,phy:75}},

    // ⭐ PSG (t4)
    {id:'p13',team:'t4',name:'Khvicha Kvaratskhelia',position:'Forward',rating:92,age:26,photo:'https://img.championat.com/s/732x488/news/big/b/x/hvicha-kvaracheliya-stal-pervym-gruzinom-zabivshim-v-plej-off-lch_1740042402867488339.jpg',bio:'Грузия делает аййтттт.',stats:{pac:99,sho:91,pas:82,drb:94,def:36,phy:78}},
    {id:'p14',team:'t4',name:'Ousmane Dembélé',position:'Forward',rating:86,age:27,photo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZVC4ET7Yvbvreqrse0dn4fg0PEewlvENHTw&s',bio:'Уникальный дриблер с двумя ногами.',stats:{pac:94,sho:79,pas:80,drb:92,def:40,phy:70}},
    {id:'p15',team:'t4',name:'Marquinhos',position:'Defender',rating:88,age:30,photo:'https://source.unsplash.com/featured/?marquinhos,football',bio:'Капитан PSG, стабильный центрбек.',stats:{pac:78,sho:55,pas:78,drb:72,def:89,phy:82}},
    {id:'p16',team:'t4',name:'Gianluigi Donnarumma',position:'Goalkeeper',rating:89,age:26,photo:'https://source.unsplash.com/featured/?donnarumma,goalkeeper',bio:'Высокий, мощный и реактивный.',stats:{pac:40,sho:30,pas:68,drb:60,def:91,phy:80}}
],

  news: [
    {id:'n1',title:'Обновление составов — Неделя 46',date:'2025-11-15',image:'https://i.redd.it/qi3ld2st166c1.jpg',content:'Команды обновили составы перед важными матчами. Подробный разбор переходов и стартовых одиннадцатых.'},
    {id:'n2',title:'Промокод: WINTER50',date:'2025-11-10',image:'https://i.ytimg.com/vi/5uz8tM4-_1s/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAuS5BwA2HHAnVVl74Su3bynRiH2A',content:'Эксклюзивный промокод WINTER50 — 50% на премиум в течение 48 часов.'},
    {id:'n3',title:'Новый патч v2.3',date:'2025-11-12',image:'https://play-lh.googleusercontent.com/I4V6tGPfrdyyE34TIogcsZNRXVIeZUVa7eLeQFbrsZznChHLkvviEHnpD6qdL_0fl3PvTZ38lSRdAU0DQyo-=w526-h296-rw',content:'Патч с изменениями баланса, исправлениями и улучшениями матчмейкинга.'},
    {id:'n4',title:'Интервью с тренером Aurora FC',date:'2025-11-14',image:'https://media.contentapi.ea.com/content/dam/ea/easports/fifa/news-media/2014/september/fifa-15-ultimate-team-mobile-header.jpg.adapt.crop16x9.575p.jpg',content:'Тренер делится планами на сезон и рассказывает о тактике.'},
    {id:'n5',title:'Раздача наборов',date:'2025-10-30',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH1ybypOuUP8LDgwgoSm9ZFo5uvz9gcNycVg&s',content:'В честь праздничного события игроки получили бесплатные наборы.'},
    {id:'n6',title:'Соревнование: Зимний Кубок',date:'2025-12-01',image:'https://zastavki.gas-kvas.com/uploads/posts/2024-09/zastavki-gas-kvas-com-4e0c-p-zastavki-fifa-mobail-2.jpg',content:'Анонс турнира с крупными призами и стримами.'},
    {id:'n7',title:'Баланс героев обновлен',date:'2025-11-18',image:'https://kvaclub.ru/wp-content/uploads/2025/09/2025-09-25-08-14-50.jpg',content:'Изменения в характеристиках некоторых игроков.'},
    {id:'n8',title:'Hotfix: исправлены баги',date:'2025-11-19',image:'https://static.lagofast.com/blog/cover/1758001241770425.jpg',content:'Мелкие багфиксы и оптимизации.'},
    {id:'n9',title:'Советы по микротранзакциям',date:'2025-11-05',image:'https://app-time.ru/uploads/posts/inner/2023/08/260820231407037094f0.webp',content:'Как экономно тратить валюту и покупать выгодные наборы.'},
    {id:'n10',title:'Скидки в магазине',date:'2025-11-20',image:'https://play-lh.googleusercontent.com/-nU_bIl_J7aDVmB7DV0I64cPf-rdmPUC-p2F59qXuuLhOCtOA2w0EoHTWCCPba6nSjKqYWVUIKOHtfBe12tSJg=w526-h296-rw',content:'Черная пятница: скидки до 60% на внутриигровые товары.'}
  ],
  events: [
    {id:'e1',title:'Чемпионат — Раунд 1',date:'2025-11-20',image:'https://static.lagofast.com/blog/cover/1758001241770425.jpg',details:'Матчи между лучшими командами.'},
    {id:'e2',title:'Турнир: Зимний Кубок',date:'2025-12-10',image:'https://play-lh.googleusercontent.com/-nU_bIl_J7aDVmB7DV0I64cPf-rdmPUC-p2F59qXuuLhOCtOA2w0EoHTWCCPba6nSjKqYWVUIKOHtfBe12tSJg=w526-h296-rw',details:'Онлайн-турнир с призами.'},
    {id:'e3',title:'День открытых просмотров',date:'2026-01-05',image:'https://imag.malavida.com/mvimgbig/download-fs/ea-sports-fc-mobile-37662-2.jpg',details:'Скауты оценят молодых игроков.'},
    {id:'e4',title:'Halloween Event',date:'2025-10-31',image:'https://mir-s3-cdn-cf.behance.net/projects/404/f52827231642019.Y3JvcCw4MDgsNjMyLDAsMA.jpg',details:'Уникальные карточки и награды.'},
    {id:'e5',title:'Team of The Season',date:'2026-05-01',image:'https://img5.lalafo.com/i/posters/original/c0/ec/fd/akkaunt-fifa-mobile-id-70599680-862302539.jpeg',details:'Лучшие игроки сезона.'},
    {id:'e6',title:'Charity Match',date:'2026-03-12',image:'https://image.winudf.com/v2/image1/Y29tLm5leG9uLmZta19pY29uXzE3NTAyODQ1ODRfMDg3/icon.png?w=186&fakeurl=1',details:'Благотворительный матч со звездами.'},
    {id:'e7',title:'Pre-season Friendly',date:'2026-07-20',image:'https://avatars.mds.yandex.net/i?id=15a382d658f22cf6f4e8bc7bdb53b3f5a46f5140-10414794-images-thumbs&n=13',details:'Контрольные матчи перед сезоном.'},
    {id:'e8',title:'Community Cup',date:'2026-02-14',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUqJ0jqFGAmx1PVFtcMkaVTIIas6De6epfVg&s',details:'Турнир для игроков сообщества.'}
  ]
};

/* -------- UTILS -------- */
const $ = sel => document.querySelector(sel);
const $$$ = sel => Array.from(document.querySelectorAll(sel));
const playerTpl = $('#playerTpl');
const newsTpl = $('#newsTpl');
const eventTpl = $('#eventTpl');

/* -------- NAV & SEARCH -------- */
function showSection(id){
  $$$('.section').forEach(s => s.classList.add('hidden'));
  const el = document.getElementById(id); if(el) el.classList.remove('hidden');
  $$$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.section === id));
  window.scrollTo({top:0,behavior:'smooth'});
}
$$$('.nav-btn').forEach(b => b.addEventListener('click', ()=> showSection(b.dataset.section)));
$$$('[data-section]').forEach(b => b.addEventListener('click', e => {
  const sec = e.currentTarget.dataset.section;
  if(sec) showSection(sec);
}));

$('#searchInput').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  if(!q){ renderPlayers(); renderNews(); renderEvents(); return; }
  showSection('players');
  renderPlayers({q});
});

/* -------- RENDER HOME -------- */
function renderHome(){
  $('#homeTopPlayers').textContent = db.players.slice().sort((a,b)=>b.rating-a.rating).slice(0,6).map(p=>p.name).join(', ');
  $('#homeEvents').textContent = db.events.slice(0,3).map(e=>`${e.title} (${e.date})`).join(' • ');
  $('#homePromo').textContent = db.news.filter(n=>n.title.toLowerCase().includes('промокод') || n.title.toLowerCase().includes('промокод')).map(n=>n.title).join(', ') || 'Нет актуальных промокодов';
}

/* -------- RENDER PLAYERS -------- */
function renderPlayers(opts = {}) {
  const grid = $('#playersGrid'); if(!grid) return;
  grid.innerHTML = '';
  let list = db.players.slice();

  // filters and search
  if(opts.team && opts.team !== 'all') list = list.filter(p => p.team === opts.team);
  if(opts.pos && opts.pos !== 'all') list = list.filter(p => p.position === opts.pos);
  if(opts.q) list = list.filter(p => p.name.toLowerCase().includes(opts.q));
  if(opts.sort === 'name') list.sort((a,b)=>a.name.localeCompare(b.name));
  else list.sort((a,b)=>b.rating-a.rating);

  list.forEach(p => {
    const node = playerTpl.content.cloneNode(true);
    const article = node.querySelector('.player-card');
    const photo = node.querySelector('.photo');
    const pname = node.querySelectorAll('.pname');
    const pmeta = node.querySelectorAll('.pmeta');
    const rating = node.querySelector('.rating');
    photo.style.backgroundImage = `url('${p.photo}')`;
    pname.forEach(n => n.textContent = p.name);
    pmeta.forEach(m => m.textContent = `${p.position} • ${p.age} лет • ${db.teams.find(t=>t.id===p.team).name}`);
    rating.textContent = p.rating;

    // stats bars
    node.querySelector('.pac').style.width = (p.stats.pac||60) + '%';
    node.querySelector('.sho').style.width = (p.stats.sho||60) + '%';
    node.querySelector('.pas').style.width = (p.stats.pas||60) + '%';

    // full stats
    node.querySelector('.fullstats').innerHTML = Object.entries(p.stats).map(([k,v])=>`<div>${k.toUpperCase()}: ${v}</div>`).join('');
    node.querySelector('.bio').textContent = p.bio;

    // flip on hover (desktop) and click (mobile)
    const innerFront = node.querySelector('.inner.card-front');
    const innerBack = node.querySelector('.inner.card-back');
    const wrapper = node.querySelector('.card-3d');
    // build combined inner wrapper to transform
    const combined = document.createElement('div');
    combined.className = 'inner-combo';
    combined.style.position = 'relative';
    combined.style.transformStyle = 'preserve-3d';
    combined.style.transition = 'transform .7s';
    // move card-front & card-back into combined
    const front = node.querySelector('.card-front');
    const back = node.querySelector('.card-back');
    front.classList.add('front-face');
    back.classList.add('back-face');
    combined.appendChild(front);
    combined.appendChild(back);
    wrapper.appendChild(combined);

    // hover rotate
    wrapper.addEventListener('mouseenter', ()=> combined.style.transform = 'rotateY(180deg)');
    wrapper.addEventListener('mouseleave', ()=> combined.style.transform = 'rotateY(0deg)');
    // mobile tap to toggle
    wrapper.addEventListener('click', (ev)=> {
      if(combined.style.transform === 'rotateY(180deg)') combined.style.transform = 'rotateY(0deg)';
      else combined.style.transform = 'rotateY(180deg)';
    });

    // buttons
    node.querySelector('.btn.view').addEventListener('click', (ev)=>{
      ev.stopPropagation();
      alert(`${p.name}\n${p.position} • ${p.age} лет\nРейтинг: ${p.rating}\n\n${p.bio}\n\n${Object.entries(p.stats).map(x=>x[0].toUpperCase()+': '+x[1]).join('\n')}`);
    });
    node.querySelector('.btn.add-compare').addEventListener('click', (ev)=>{
      ev.stopPropagation();
      addToCompare(p.id);
      showSection('compare');
      renderCompareSlots();
    });

    grid.appendChild(node);
  });
}

/* -------- FILTER INIT -------- */
function initFilters(){
  const teamSel = document.createElement('option');
  // populate team select in UI
  const teamFilter = document.getElementById('teamFilter');
  db.teams.forEach(t => {
    const o = document.createElement('option'); o.value=t.id; o.textContent=t.name; teamFilter.appendChild(o);
  });
  const posFilter = document.getElementById('posFilter');
  const posSet = new Set(db.players.map(p=>p.position));
  posSet.forEach(pos => { const o=document.createElement('option'); o.value=pos; o.textContent=pos; posFilter.appendChild(o); });

  document.getElementById('sortFilter').addEventListener('change', ()=> {
    applyPlayerFilters();
  });
  teamFilter.addEventListener('change', ()=> applyPlayerFilters());
  posFilter.addEventListener('change', ()=> applyPlayerFilters());
  document.getElementById('resetFilters').addEventListener('click', ()=> {
    teamFilter.value='all'; posFilter.value='all'; document.getElementById('sortFilter').value='rating'; renderPlayers();
  });
}
function applyPlayerFilters(){
  const team = document.getElementById('teamFilter').value;
  const pos = document.getElementById('posFilter').value;
  const sort = document.getElementById('sortFilter').value;
  renderPlayers({team, pos, sort});
}

/* -------- COMPARE -------- */
let slotA = null, slotB = null;
function addToCompare(id){
  if(!slotA) slotA = id;
  else if(!slotB && slotA !== id) slotB = id;
  else { slotA = id; slotB = null; }
  renderCompareSlots();
}
function renderCompareSlots(){
  const aEl = $('#slotA'); const bEl = $('#slotB'); aEl.innerHTML = ''; bEl.innerHTML = '';
  if(slotA){
    const p = db.players.find(x=>x.id===slotA);
    aEl.innerHTML = `<h3>${p.name}</h3><div class="muted">${p.position} • ${p.age}</div><div style="font-weight:800;margin-top:8px">Рейтинг: ${p.rating}</div>`;
  } else aEl.textContent = 'Слот A пуст';
  if(slotB){
    const p = db.players.find(x=>x.id===slotB);
    bEl.innerHTML = `<h3>${p.name}</h3><div class="muted">${p.position} • ${p.age}</div><div style="font-weight:800;margin-top:8px">Рейтинг: ${p.rating}</div>`;
  } else bEl.textContent = 'Слот B пуст';

  // render comparison table if both filled
  const res = $('#compareResult');
  if(slotA && slotB){
    const p = db.players.find(x=>x.id===slotA);
    const q = db.players.find(x=>x.id===slotB);
    res.classList.remove('hidden');
    res.innerHTML = `<h3>Сравнение: ${p.name} vs ${q.name}</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
        <div class="card glass"><strong>${p.rating}</strong><div class="muted">Рейтинг</div></div>
        <div class="card glass"><strong>${q.rating}</strong><div class="muted">Рейтинг</div></div>

        <div class="card glass"><strong>${p.stats.pac}</strong><div class="muted">PAC</div></div>
        <div class="card glass"><strong>${q.stats.pac}</strong><div class="muted">PAC</div></div>

        <div class="card glass"><strong>${p.stats.sho}</strong><div class="muted">SHO</div></div>
        <div class="card glass"><strong>${q.stats.sho}</strong><div class="muted">SHO</div></div>

        <div class="card glass"><strong>${p.stats.pas}</strong><div class="muted">PAS</div></div>
        <div class="card glass"><strong>${q.stats.pas}</strong><div class="muted">PAS</div></div>

        <div class="card glass"><strong>${p.stats.drb}</strong><div class="muted">DRB</div></div>
        <div class="card glass"><strong>${q.stats.drb}</strong><div class="muted">DRB</div></div>

        <div class="card glass"><strong>${p.stats.def}</strong><div class="muted">DEF</div></div>
        <div class="card glass"><strong>${q.stats.def}</strong><div class="muted">DEF</div></div>
      </div>`;
  } else {
    res.classList.add('hidden');
    res.innerHTML = '';
  }
}
// compare search add
$('#compareAdd').addEventListener('click', ()=>{
  const q = $('#compareSearch').value.trim().toLowerCase();
  if(!q) return alert('Введите имя');
  const p = db.players.find(x=>x.name.toLowerCase().includes(q));
  if(!p) return alert('Игрок не найден');
  addToCompare(p.id);
  renderCompareSlots();
});

/* -------- NEWS & EVENTS -------- */
function renderNews(){
  const box = $('#newsGrid'); if(!box) return; box.innerHTML = '';
  db.news.forEach(n => {
    const node = newsTpl.content.cloneNode(true);
    node.querySelector('.nimg').src = n.image;
    node.querySelector('.ntitle').textContent = n.title;
    node.querySelector('.ntext').textContent = n.content.length>140? n.content.slice(0,140)+'...' : n.content;
    node.querySelector('.ndate').textContent = n.date;
    node.querySelector('.news-card').addEventListener('click', ()=> alert(n.title + '\n\n' + n.content));
    box.appendChild(node);
  });
}
function renderEvents(){
  const box = $('#eventsGrid'); if(!box) return; box.innerHTML = '';
  db.events.forEach(e => {
    const node = eventTpl.content.cloneNode(true);
    node.querySelector('.eimg').src = e.image;
    node.querySelector('.etitle').textContent = e.title;
    node.querySelector('.etext').textContent = e.details;
    node.querySelector('.edate').textContent = e.date;
    box.appendChild(node);
  });
}

/* -------- INIT -------- */
function init(){
  renderHome();
  initFilters();
  renderPlayers();
  renderNews();
  renderEvents();
  showSection('home');

  // quick keyboard admin add (press A)
  document.addEventListener('keydown', e => {
    if(e.key.toLowerCase() === 'a'){
      const name = prompt('Имя игрока (например: John D.)');
      if(!name) return;
      const id = 'p' + Date.now();
      db.players.push({id,team:'t1',name,position:'Midfielder',rating:70,age:20,photo:'https://source.unsplash.com/featured/?football,player,'+Math.random(),bio:'Новый игрок',stats:{pac:70,sho:68,pas:70,drb:70,def:60,phy:70}});
      renderPlayers();
      alert('Игрок добавлен локально');
    }
  });
}
init();
