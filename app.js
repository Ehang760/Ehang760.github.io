const { createApp } = Vue;

/* ---------- 平台图标 ---------- */
const ICONS = {
  win: '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M0 2.4 6.5 1.5v6H0zM7.4 1.4 16 0v7.5H7.4zM0 8.6h6.5v6L0 13.6zM7.4 8.6H16V16l-8.6-1.2z"/></svg>',
  mac: '<svg width="11" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M11.6 8.6c0-2 1.6-2.9 1.7-3-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2.1-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.6 2 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1 0 1.8-1 2.5-2 .5-.8.8-1.6.8-1.7 0 0-1.9-.8-1.9-2.8zM9.4 2.7c.5-.6.9-1.5.8-2.4-.8 0-1.8.6-2.4 1.2-.5.5-.9 1.4-.8 2.3.9.1 1.8-.5 2.4-1.1z"/></svg>',
  linux: '<svg width="11" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.2c-1.6 0-2.6 1.3-2.6 3 0 1 .2 1.6 0 2.4-.3.9-1.2 2-1.2 3.4 0 1.6 1.7 2.4 3.8 2.4s3.8-.8 3.8-2.4c0-1.4-.9-2.5-1.2-3.4-.2-.8 0-1.4 0-2.4 0-1.7-1-3-2.6-3z"/></svg>'
};

const ART = {
  neon:    'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Jgfmb3chRotItUxz2dncfmpMnCh',
  knight:  'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/YJ1VbLrxxow9Rkx8MTMc46m3nWc',
  racing:  'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/FYLKb6alDorAWdxXN71cmKitnwh',
  station: 'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/FdYLbjr72oczNCxrEqoch4BYnfe',
  tide:    'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/D6kpbQqVQoDCVSxcJwGcqwPwnDg',
  farm:    'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GImablLppoxrprxfxUPcoXdznVK',
  space:   'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ULOJbl6pOoCBcWxLIgYcFDXjnog',
  siege:   'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Gg1pbJJBroZez1x3tXycTP3InDf'
};

const SPEC_DEFAULT = {
  os:'Windows 10 64 位', cpu:'Intel Core i5-8400 / AMD Ryzen 5 2600',
  ram:'8 GB RAM', gpu:'NVIDIA GTX 1060 / AMD RX 580', disk:'需要 45 GB 可用空间'
};

const GAMES = [
  {
    id:'space', title:'星海舰队：破晓远征', en:'Starfleet Ascendant',
    art:ART.space, tags:['策略','太空','多人','大型战略'], plats:['win'],
    price:248, old:0, off:0, date:'2026 年 11 月 4 日', dev:'远星工作室', pub:'远星互动',
    rating:'特别好评 (8,412)', wished:false,
    sub:'抢先体验 · 大型战略 · 支持中文 | 2026 年 11 月 4 日发售',
    desc:'在银河尺度上调配舰队、殖民地与补给线。每一场会战都会改变星图的归属，而落后于对手的工业生产往往比输掉一场战斗更致命。',
    quote:'“把大战略的沉重感和舰队交火的爽快感同时做出来了。”——玩家评测',
    spec:{os:'Windows 10/11 64 位', cpu:'Intel i7-9700K / AMD Ryzen 7 3700X', ram:'16 GB RAM', gpu:'NVIDIA RTX 2060 / AMD RX 5700', disk:'需要 80 GB 可用空间'}
  },
  {
    id:'siege', title:'第九门围城', en:'Siege of the Ninth Gate',
    art:ART.siege, tags:['策略','中世纪','战争'], plats:['win','mac'],
    price:152.6, old:218, off:30, date:'2026 年 6 月 18 日', dev:'灰石塔', pub:'灰石塔发行',
    rating:'好评如潮 (21,308)', wished:false,
    sub:'策略 / 中世纪 · 已发售 | 简体中文界面与字幕',
    desc:'你不是那个守城的人，而是决定城墙何时倒塌的人。投石机配重、地道挖掘与补给消耗都被做成了可以精确计算的变量。',
    quote:'“攻城锤撞上城门的那一下，我居然听见了自己心跳。”——玩家评测',
    spec:{os:'Windows 10 64 位', cpu:'Intel Core i5-7500', ram:'8 GB RAM', gpu:'NVIDIA GTX 970', disk:'需要 32 GB 可用空间'}
  },
  {
    id:'neon', title:'霓虹夜行', en:'Neon Wake',
    art:ART.neon, tags:['动作','赛博朋克','单人'], plats:['win','mac'],
    price:128.7, old:198, off:35, date:'2026 年 3 月 12 日', dev:'雨巷工作室', pub:'雨巷工作室',
    rating:'特别好评 (14,006)', wished:false,
    sub:'动作 / 赛博朋克 · 单机剧情 | 已发售',
    desc:'在下不完的雨里跑腿、追踪、交易，然后决定谁值得被救。义体改造和街区声望会真实改变可供选择的路线。',
    quote:'“赛博朋克该有的潮湿和疲惫，它全都拍在了屏幕上。”——媒体评测 8.7/10',
    spec:SPEC_DEFAULT
  },
  {
    id:'knight', title:'灰烬王座', en:'Ashfall Sovereign',
    art:ART.knight, tags:['角色扮演','魂类','高难度'], plats:['win'],
    price:214.4, old:268, off:20, date:'2026 年 1 月 30 日', dev:'黑铁工坊', pub:'黑铁工坊',
    rating:'好评如潮 (33,902)', wished:false,
    sub:'角色扮演 / 魂类 · 已发售 | 支持中文',
    desc:'王国烧成了灰，你提着还没熄的剑往里走。每场 Boss 战的招式都写在地形里，学会读地形比记住连段更重要。',
    quote:'“难得有魂类把地图做成了敌人本身。”——媒体评测 9/10',
    spec:{os:'Windows 10 64 位', cpu:'Intel Core i7-7700 / AMD Ryzen 5 3600', ram:'12 GB RAM', gpu:'NVIDIA GTX 1070', disk:'需要 55 GB 可用空间'}
  },
  {
    id:'racing', title:'极速弯道', en:'Apex Circuit',
    art:ART.racing, tags:['竞速','模拟','支持手柄'], plats:['win','linux'],
    price:84, old:168, off:50, date:'2025 年 10 月 9 日', dev:'弯心工作室', pub:'弯心工作室',
    rating:'特别好评 (6,733)', wished:false,
    desc:'一条山路、一台后驱车、没有辅助线。轮胎温度和刹车衰减都按真实曲线走，所以你必须在入弯前就把车稳住。',
    quote:'“关掉所有辅助之后，它是我今年开过最诚实的一台车。”——玩家评测',
    spec:SPEC_DEFAULT
  },
  {
    id:'station', title:'空站信号', en:'Hollow Signal',
    art:ART.station, tags:['生存恐怖','科幻','合作'], plats:['win'],
    price:96, old:128, off:25, date:'2026 年 4 月 22 日', dev:'深空回声', pub:'夜航发行',
    rating:'多半好评 (4,281)', wished:false,
    desc:'空间站的灯每隔九十秒熄一次，你只有九十秒能看清走廊。氧气、电力和同伴的信任，三样里总要先丢一样。',
    quote:'“红光亮起来的时候，我宁愿自己没看清。”——玩家评测',
    spec:SPEC_DEFAULT
  },
  {
    id:'tide', title:'潮汐之约', en:'Tidebound',
    art:ART.tide, tags:['冒险','手绘','叙事'], plats:['win','mac'],
    price:58.8, old:98, off:40, date:'2026 年 8 月 1 日', dev:'纸船小组', pub:'纸船小组',
    rating:'好评如潮 (9,154)', wished:false,
    desc:'一页页手绘的航海日记，写着一个不愿意回家的人。没有战斗，只有风向、补给和那些你没能说出口的话。',
    quote:'“玩到最后一章才发现，地图边缘不是海，是他自己。”——玩家评测',
    spec:{os:'Windows 8 64 位', cpu:'Intel Core i3-6100', ram:'4 GB RAM', gpu:'集成显卡', disk:'需要 12 GB 可用空间'}
  },
  {
    id:'farm', title:'田园小站', en:'Grid & Grow',
    art:ART.farm, tags:['模拟','休闲','建造'], plats:['win','mac','linux'],
    price:57.8, old:68, off:15, date:'2026 年 9 月 26 日', dev:'小满工作室', pub:'小满工作室',
    rating:'特别好评 (12,470)', wished:false,
    desc:'从一条半废的支线铁道开始，把荒掉的站台重新接回镇子。节奏很慢，慢到你会开始在意每个村民今天的天气。',
    quote:'“下班以后什么都不想干，只想把车厢挂上。”——玩家评测',
    spec:{os:'Windows 10 64 位', cpu:'Intel Core i3-8100', ram:'8 GB RAM', gpu:'NVIDIA GTX 750 Ti', disk:'需要 6 GB 可用空间'}
  }
];

const FREEBIES = [
  { id:'f1', title:'星海前哨', art:ART.space, tags:['策略','多人'], plats:['win'], price:0, old:0, off:0, date:'2026 年 5 月 2 日', dev:'远星工作室', pub:'远星互动', rating:'多半好评 (3,120)', en:'Starfleet Outpost',
    desc:'星海舰队的免费入门版本，包含两艘起始舰和一张边境星图。', quote:'“免费部分已经够玩一个周末了。”', spec:SPEC_DEFAULT, wished:false },
  { id:'f2', title:'空站：回声', art:ART.station, tags:['合作','恐怖'], plats:['win'], price:0, old:0, off:0, date:'2026 年 7 月 14 日', dev:'深空回声', pub:'夜航发行', rating:'好评 (2,044)', en:'Hollow: Echo',
    desc:'四人合作的免费恐怖关卡，独立于本篇运行，进度互通。', quote:'“队友的手电比怪物还吓人。”', spec:SPEC_DEFAULT, wished:false },
  { id:'f3', title:'小镇合伙人', art:ART.farm, tags:['模拟','联机'], plats:['win'], price:0, old:0, off:0, date:'2026 年 10 月 3 日', dev:'小满工作室', pub:'小满工作室', rating:'特别好评 (5,318)', en:'Town Partners',
    desc:'和最多三位朋友共用一座农场，产出和账本都摊开在桌面上。', quote:'“吵着分钱的时候最好玩。”', spec:SPEC_DEFAULT, wished:false }
];

const GENRES = [
  { k:1, items:['动作','冒险','独立','角色扮演','模拟','策略'] },
  { k:2, items:['竞速','体育','休闲','恐怖','解谜','平台跳跃'] },
  { k:3, items:['免费游玩','抢先体验','大型多人在线','合作','多人','单人'] },
  { k:4, items:['开放世界','像素图形','手绘','科幻','奇幻','赛博朋克'] },
  { k:5, items:['实用工具','音频制作','设计与插画','照片编辑','视频制作','动画与建模'] },
  { k:6, items:['弹幕射击','塔防','卡牌','回合制','生存','建造'] }
];

const app = createApp({
  data(){
    return {
      icons: ICONS,
      games: JSON.parse(JSON.stringify(GAMES)),
      freebies: FREEBIES,
      genres: GENRES,
      spotlightIds: ['space','siege','neon'],
      miniIds: ['knight','racing','station','tide'],
      offerIds: ['neon','knight','racing','station'],
      freshIds: ['farm','tide','space','siege'],
      topIds: ['siege','space','neon','knight','racing','station','tide','farm','siege','neon'],
      slide: 0,
      slideTimer: null,
      cart: [],
      cartOpen: false,
      q: '',
      searchOpen: false,
      active: null,
      scrolled: false,
      toastMsg: '',
      toastOn: false,
      toastTimer: null,
      now: Date.now(),
      clock: null
    };
  },
  computed: {
    spotlight(){ return this.spotlightIds.map(id => this.byId(id)).filter(Boolean); },
    miniCards(){ return this.miniIds.map(id => this.byId(id)).filter(Boolean); },
    offers(){ return this.offerIds.map(id => this.byId(id)).filter(Boolean); },
    fresh(){ return this.freshIds.map(id => this.byId(id)).filter(Boolean); },
    topSellers(){
      return this.topIds.map((id,i) => {
        const g = this.byId(id);
        if(!g) return null;
        if(i === 8) return Object.assign({}, g, { id:g.id+'-dlx', title:g.title+'：王座版', price:318, old:0, off:0 });
        if(i === 9) return Object.assign({}, g, { id:g.id+'-ost', title:g.title+' 原声集', price:38, old:0, off:0 });
        return g;
      }).filter(Boolean);
    },
    cartTotal(){ return this.cart.reduce((s,it) => s + it.price, 0); },
    wishCount(){ return this.games.filter(g => g.wished).length; },
    searchHits(){
      const kw = this.q.trim();
      if(!kw) return [];
      return this.games.filter(g => (g.title + g.en + g.tags.join('')).toLowerCase().indexOf(kw.toLowerCase()) > -1);
    },
    countdown(){
      const t = this.now;
      const d = new Date(t);
      const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0).getTime();
      let s = Math.max(0, Math.floor((end - t)/1000));
      const h = String(Math.floor(s/3600)).padStart(2,'0');
      const m = String(Math.floor(s%3600/60)).padStart(2,'0');
      const sec = String(s%60).padStart(2,'0');
      return h + ':' + m + ':' + sec;
    }
  },
  methods: {
    byId(id){ return this.games.find(g => g.id === id) || this.freebies.find(g => g.id === id); },
    money(v){ return Number(v || 0).toFixed(2); },
    toast(msg){
      this.toastMsg = msg;
      this.toastOn = true;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { this.toastOn = false; }, 2100);
    },
    goSlide(i){ this.slide = (i + this.spotlight.length) % this.spotlight.length; this.restart(); },
    nextSlide(){ this.goSlide(this.slide + 1); },
    prevSlide(){ this.goSlide(this.slide - 1); },
    restart(){
      clearInterval(this.slideTimer);
      this.slideTimer = setInterval(() => {
        this.slide = (this.slide + 1) % this.spotlight.length;
      }, 6500);
    },
    toggleWish(g){
      g.wished = !g.wished;
      this.toast(g.wished ? '已加入愿望单：' + g.title : '已从愿望单移除：' + g.title);
    },
    addToCart(g){
      if(this.cart.some(c => c.id === g.id)){ this.toast('已在购物车中：' + g.title); return; }
      this.cart.push({ id:g.id, title:g.title, price:g.price });
      this.toast('已加入购物车：' + g.title);
    },
    removeFromCart(i){
      const it = this.cart[i];
      this.cart.splice(i, 1);
      if(it) this.toast('已移除：' + it.title);
    },
    openGame(g){
      this.active = g;
      this.searchOpen = false;
      document.documentElement.style.overflow = 'hidden';
    },
    closeGame(){
      this.active = null;
      document.documentElement.style.overflow = '';
    }
  },
  watch: {
    active(v){
      document.documentElement.style.overflow = v ? 'hidden' : '';
    }
  },
  mounted(){
    this.restart();
    this.clock = setInterval(() => { this.now = Date.now(); }, 1000);

    window.addEventListener('scroll', () => {
      this.scrolled = window.scrollY > 40;
    }, { passive:true });

    document.addEventListener('click', (e) => {
      if(!e.target.closest('.search')) this.searchOpen = false;
      if(!e.target.closest('.panel') && !e.target.closest('.lnk')) this.cartOpen = false;
    });

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape'){
        this.closeGame();
        this.cartOpen = false;
        this.searchOpen = false;
      }
      if(e.key === 'ArrowRight' && !this.active) this.nextSlide();
      if(e.key === 'ArrowLeft' && !this.active) this.prevSlide();
    });
  },
  beforeUnmount(){
    clearInterval(this.slideTimer);
    clearInterval(this.clock);
  }
});

app.mount('#app');
