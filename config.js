/* ==========================================================================
   Kodo Scent Forum（香道氣味論壇）— Core Configuration, 52 Regions & Global Open-Meteo API
   ========================================================================== */

(function (global) {
  'use strict';

  const KODO_CONFIG = {
    appName: 'Kodo Scent Forum',
    appSubtitle: '香道氣味論壇',
    brandPhilosophy: '源自香道『聽香』精神——在冷調靜謐中記錄每一支香水的年份與靈魂。',
    officialHandle: '@kodo_forum',
    officialDisplayName: 'Kodo Scent Forum 官方',
    reservedHandles: ['kodo', 'kodoscent', 'kodo_forum', 'admin', 'official'],
    version: '2.0.0',
    SUPABASE_URL: 'https://ivzpmiqivdqrgplmcioe.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_rUTU3qPEcPaW6f3loShXXw_zQ7MMW-6',
    defaultLang: 'zh-TW',
    defaultTheme: 'darkroom',
    defaultCity: {
      name: '台灣 · 新北市 · 中和區',
      nameEn: 'Taiwan · New Taipei · Zhonghe',
      country: 'TW',
      lat: 24.9994,
      lon: 121.4988,
      timezone: 'Asia/Taipei'
    },
    limits: {
      freeHandleChanges: 2, // 第 3 次起需看廣告
      maxSelectedCountries: 10,
      secondhandDisputeHours: 120
    },
    notifications: {
      defaultOfficialAnnouncements: true,
      defaultMemberDms: true,
      mandatoryOfficialHandle: '@kodo_forum',
      policyNote: {
        'zh-TW': '🛡️ 為保障二手交易安全與 120 小時棄單舉證通知送達，來自 Kodo Scent Forum 官方（@kodo_forum ✓）的一對一私人訊息無法於站內關閉靜音。',
        'zh-CN': '🛡️ 为保障二手交易安全与 120 小时弃单举证通知送达，来自 Kodo Scent Forum 官方（@kodo_forum ✓）的一对一私人消息无法于站内关闭静音。',
        en: '🛡️ To safeguard secondhand trades and 120-hour abandonment dispute notices, 1-on-1 messages from Kodo Scent Forum Official (@kodo_forum ✓) cannot be muted in-app.',
        ja: '🛡️ 中古取引の安全と120時間キャンセル申立通知の確実な到達のため、Kodo Scent Forum 公式（@kodo_forum ✓）からの1対1メッセージはアプリ内でミュートできません。'
      }
    },
    plans: {
      free: {
        id: 'free',
        label: 'Free',
        subtitle: { 'zh-TW': '基礎版', 'zh-CN': '基础版', en: 'Starter', ja: 'ベーシック' },
        price: { 'zh-TW': 'NT$ 0 / 月', 'zh-CN': 'NT$ 0 / 月', en: 'NT$ 0 / mo', ja: 'NT$ 0 / 月' },
        monthlyPrice: { 'zh-TW': 'NT$ 0 / 月', 'zh-CN': 'NT$ 0 / 月', en: 'NT$ 0 / mo', ja: 'NT$ 0 / 月' },
        yearlyPrice: { 'zh-TW': 'NT$ 0 / 年', 'zh-CN': 'NT$ 0 / 年', en: 'NT$ 0 / yr', ja: 'NT$ 0 / 年' },
        yearlySave: null,
        perks: {
          'zh-TW': '2 款黑白預設主題 · 完整論壇／SOTD／私人用香日曆 · 含廣告位',
          'zh-CN': '2 款黑白默认主题 · 完整论坛／SOTD／私人用香日历 · 含广告位',
          en: '2 B&W Themes · Full Forum, SOTD & Private Calendar · Ads',
          ja: 'モノクロ標準2テーマ・フォーラム／SOTD／非公開香り日記・広告あり'
        },
        proThemes: false,
        proEffects: false,
        adFree: false
      },
      lite: {
        id: 'lite',
        label: 'Lite',
        subtitle: { 'zh-TW': '去廣告版', 'zh-CN': '去广告版', en: 'Ad-Free', ja: '広告なし' },
        price: { 'zh-TW': 'NT$ 40 / 月', 'zh-CN': 'NT$ 40 / 月', en: 'NT$ 40 / mo', ja: 'NT$ 40 / 月' },
        monthlyPrice: { 'zh-TW': 'NT$ 40 / 月', 'zh-CN': 'NT$ 40 / 月', en: 'NT$ 40 / mo', ja: 'NT$ 40 / 月' },
        yearlyPrice: { 'zh-TW': 'NT$ 400 / 年', 'zh-CN': 'NT$ 400 / 年', en: 'NT$ 400 / yr', ja: 'NT$ 400 / 年' },
        yearlySave: { 'zh-TW': '年付省 NT$ 80', 'zh-CN': '年付省 NT$ 80', en: 'Save NT$ 80/yr', ja: '年払いで NT$ 80 お得' },
        perks: {
          'zh-TW': '全站去廣告 · 解鎖全 6 套沙龍靜態主題與微調色盤',
          'zh-CN': '全站去广告 · 解锁全 6 套沙龙静态主题与微调色盘',
          en: 'Ad-free · Unlock all 6 static salon themes & custom palette tuner',
          ja: '広告非表示・全6種の静的サロンテーマ＆配色微調整を解放'
        },
        proThemes: true,
        proEffects: false,
        adFree: true
      },
      pro: {
        id: 'pro',
        label: 'Pro',
        subtitle: { 'zh-TW': '尊榮版', 'zh-CN': '尊荣版', en: 'Atelier Pro', ja: 'プレミアム' },
        price: { 'zh-TW': 'NT$ 100 / 月', 'zh-CN': 'NT$ 100 / 月', en: 'NT$ 100 / mo', ja: 'NT$ 100 / 月' },
        monthlyPrice: { 'zh-TW': 'NT$ 100 / 月', 'zh-CN': 'NT$ 100 / 月', en: 'NT$ 100 / mo', ja: 'NT$ 100 / 月' },
        yearlyPrice: { 'zh-TW': 'NT$ 900 / 年', 'zh-CN': 'NT$ 900 / 年', en: 'NT$ 900 / yr', ja: 'NT$ 900 / 年' },
        yearlySave: { 'zh-TW': '年付省 NT$ 300', 'zh-CN': '年付省 NT$ 300', en: 'Save NT$ 300/yr', ja: '年払いで NT$ 300 お得' },
        perks: {
          'zh-TW': '全站去廣告 · 6 套沙龍主題＋專屬動態環境特效 · 自訂色盤與貼文卡片特效',
          'zh-CN': '全站去广告 · 6 套沙龙主题＋专属动态环境特效 · 自订色盘与帖子卡片特效',
          en: 'Ad-free · 6 Salon Themes + Signature Ambient Theme FX · Custom Palette & Post Card FX',
          ja: '広告非表示・6種サロンテーマ＋専用環境モーションFX・カスタム配色＆投稿カードFX'
        },
        proThemes: true,
        proEffects: true,
        adFree: true
      }
    }
  };

  /* --------------------------------------------------------------------------
     8 Themes: 2 Default B&W + 6 Pro Salon Perfumery Themes
     -------------------------------------------------------------------------- */
  const THEMES = [
    {
      id: 'darkroom',
      tier: 'free',
      mode: 'dark',
      swatch: ['#0d0f12', '#161a20', '#e5e7eb'],
      name: { 'zh-TW': '冷調暗房', 'zh-CN': '冷调暗房', en: 'Cool Darkroom', ja: 'クール・ダークルーム' },
      desc: { 'zh-TW': '預設 · 極致黑曜底色與純白留白', 'zh-CN': '默认 · 极致黑曜底色与纯白留白', en: 'Default · Pure obsidian & crisp white', ja: '標準・黒曜石ダーク＆純白の余白' },
      vars: {
        '--bg': '#0d0f12',
        '--surface': '#14171c',
        '--surface-2': '#1b2028',
        '--surface-elevated': '#202630',
        '--border': 'rgba(255,255,255,0.085)',
        '--border-strong': 'rgba(255,255,255,0.16)',
        '--text': '#f2f4f7',
        '--text-soft': '#c6cdd6',
        '--muted': '#848e9c',
        '--accent': '#e6eaf0',
        '--accent-ink': '#0d0f12',
        '--accent-soft': 'rgba(230,234,240,0.11)',
        '--nav-bg': 'rgba(13,15,18,0.88)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#151c1b',
        '--privacy-surface': '#1c2524',
        '--privacy-border': 'rgba(147,173,164,0.22)',
        '--privacy-text': '#c7d6d0',
        '--privacy-muted': '#879e96'
      }
    },
    {
      id: 'ivory-mono',
      tier: 'free',
      mode: 'light',
      swatch: ['#f5f5f3', '#ffffff', '#141619'],
      name: { 'zh-TW': '極簡白紙', 'zh-CN': '极简白纸', en: 'Minimal Ivory', ja: 'ミニマル・アイボリー' },
      desc: { 'zh-TW': '預設 · 畫廊冷白紙感與墨黑字體', 'zh-CN': '默认 · 画廊冷白纸感与墨黑字体', en: 'Default · Gallery paper & ink black', ja: '標準・ギャラリー和紙ホワイト＆墨黒' },
      vars: {
        '--bg': '#f4f4f2',
        '--surface': '#ffffff',
        '--surface-2': '#ebebea',
        '--surface-elevated': '#e4e4e2',
        '--border': 'rgba(15,18,22,0.10)',
        '--border-strong': 'rgba(15,18,22,0.20)',
        '--text': '#121519',
        '--text-soft': '#2f353d',
        '--muted': '#68707c',
        '--accent': '#16191e',
        '--accent-ink': '#ffffff',
        '--accent-soft': 'rgba(22,25,30,0.08)',
        '--nav-bg': 'rgba(244,244,242,0.90)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#e7ecea',
        '--privacy-surface': '#eef2f0',
        '--privacy-border': 'rgba(84,110,101,0.24)',
        '--privacy-text': '#2a3a35',
        '--privacy-muted': '#5b726a'
      }
    },
    {
      id: 'arashiyama-hinoki',
      tier: 'lite',
      mode: 'dark',
      fxId: 'forest-aurora',
      fxName: { 'zh-TW': '極光冷杉林海', 'zh-CN': '极光冷杉林海', en: 'Aurora Hinoki Canopy', ja: '極光・冷杉の林海' },
      fxDesc: { 'zh-TW': '流動的翡翠綠極光光幕＋飄落的銀綠林間光點', 'zh-CN': '流动的翡翠绿极光光幕＋飘落的银绿林间光点', en: 'Flowing emerald aurora veil & falling silver-green woodland motes', ja: '揺らめく翡翠の極光幕と舞い落ちる銀緑の光の粒' },
      swatch: ['#031709', '#141d18', '#bdd0c6'],
      name: { 'zh-TW': '嵐山冷杉 (Arashiyama Hinoki)', 'zh-CN': '岚山冷杉 (Arashiyama Hinoki)', en: 'Arashiyama Hinoki', ja: '嵐山冷杉 (Arashiyama Hinoki)' },
      desc: { 'zh-TW': '雨後針葉林與濕潤苔蘚，冷冽安靜的深綠暗房。', 'zh-CN': '雨后针叶林与湿润苔藓，冷冽安静的深绿暗房。', en: 'Rain-soaked conifers and damp moss in a quiet deep-green darkroom.', ja: '雨上がりの針葉樹林と湿った苔、静謐な深緑の暗室。' },
      vars: {
        '--bg': '#031709',
        '--surface': '#141d18',
        '--surface-glass': 'rgba(20,29,24,0.87)',
        '--surface-2': 'rgba(27,39,32,0.88)',
        '--surface-elevated': '#23332a',
        '--border': 'rgba(189,208,198,0.18)',
        '--border-strong': 'rgba(189,208,198,0.36)',
        '--text': '#e6f0ea',
        '--text-soft': '#bdd0c6',
        '--muted': '#819a8d',
        '--accent': '#bdd0c6',
        '--accent-ink': '#031709',
        '--accent-soft': 'rgba(189,208,198,0.15)',
        '--nav-bg': 'rgba(3,23,9,0.88)',
        '--card-backdrop': 'blur(8px)',
        '--privacy-bg': '#0d1d14',
        '--privacy-surface': '#14261c',
        '--privacy-border': 'rgba(189,208,198,0.28)',
        '--privacy-text': '#d5e4dc',
        '--privacy-muted': '#88a194'
      }
    },
    {
      id: 'smoked-iris',
      tier: 'lite',
      mode: 'dark',
      fxId: 'iris-nebula',
      fxName: { 'zh-TW': '星塵紫霧殿堂', 'zh-CN': '星尘紫雾殿堂', en: 'Amethyst Stardust Hall', ja: '星塵・紫霧の殿堂' },
      fxDesc: { 'zh-TW': '紫晶星塵粒子閃爍浮動＋天鵝絨紫羅蘭星雲流動光暈', 'zh-CN': '紫晶星尘粒子闪烁浮动＋天鹅绒紫罗兰星云流动光晕', en: 'Twinkling amethyst stardust & velvet violet nebula aura', ja: '煌めく紫水晶の星塵とベルベット紫星雲の揺らぎ' },
      swatch: ['#0e0c12', '#1c1826', '#cac2e0'],
      name: { 'zh-TW': '煙燻鳶尾 (Smoked Iris)', 'zh-CN': '烟熏鸢尾 (Smoked Iris)', en: 'Smoked Iris', ja: '燻製アイリス (Smoked Iris)' },
      desc: { 'zh-TW': '粉霧鳶尾根與夜色天鵝絨，帶一點冷調紫灰的疏離感。', 'zh-CN': '粉雾鸢尾根与夜色天鹅绒，带一点冷调紫灰的疏离感。', en: 'Powdery orris root and midnight velvet with cool plum-gray poise.', ja: '粉霧のイリス根と夜色のベルベット、冷紫灰の静かな距離感。' },
      vars: {
        '--bg': '#0e0c12',
        '--surface': '#1c1826',
        '--surface-glass': 'rgba(28,24,38,0.87)',
        '--surface-2': 'rgba(37,32,51,0.88)',
        '--surface-elevated': '#302942',
        '--border': 'rgba(202,194,224,0.18)',
        '--border-strong': 'rgba(202,194,224,0.36)',
        '--text': '#ece7f6',
        '--text-soft': '#cac2e0',
        '--muted': '#9088ab',
        '--accent': '#cac2e0',
        '--accent-ink': '#0e0c12',
        '--accent-soft': 'rgba(202,194,224,0.16)',
        '--nav-bg': 'rgba(14,12,18,0.88)',
        '--card-backdrop': 'blur(8px)',
        '--privacy-bg': '#171421',
        '--privacy-surface': '#211c2f',
        '--privacy-border': 'rgba(202,194,224,0.26)',
        '--privacy-text': '#dad3ec',
        '--privacy-muted': '#9088a8'
      }
    },
    {
      id: 'sandalwood-amber',
      tier: 'lite',
      mode: 'dark',
      fxId: 'amber-embers',
      fxName: { 'zh-TW': '金箔餘燼聖殿', 'zh-CN': '金箔余烬圣殿', en: 'Gilded Ember Sanctuary', ja: '金箔・余燼の聖殿' },
      fxDesc: { 'zh-TW': '如燃燒紅木與金箔般向上飛舞的璀璨暖金火星＋卡片邊框琥珀流光', 'zh-CN': '如燃烧红木与金箔般向上飞舞的璀璨暖金火星＋卡片边框琥珀流光', en: 'Radiant warm-gold ember sparks rising with amber card rim shimmer', ja: '燃える紅木と金箔のように昇る暖金の火の粉と琥珀の縁光' },
      swatch: ['#210000', '#3b2727', '#507558'],
      name: { 'zh-TW': '檀木血珀 (Sandalwood Amber)', 'zh-CN': '檀木血珀 (Sandalwood Amber)', en: 'Sandalwood Amber', ja: '檀木血珀 (Sandalwood Amber)' },
      desc: { 'zh-TW': '陳年紅木與溫潤琥珀，像老派沙龍木櫃裡的暖暗光影。', 'zh-CN': '陈年红木与温润琥珀，像老派沙龙木柜里的暖暗光影。', en: 'Aged rosewood and warm amber — dusk light inside a heritage perfumery cabinet.', ja: '熟成紅木と温潤な琥珀、老舗サロンの木棚に宿る暖暗の光影。' },
      vars: {
        '--bg': '#210000',
        '--surface': '#3b2727',
        '--surface-glass': 'rgba(59,39,39,0.88)',
        '--surface-2': 'rgba(72,48,48,0.88)',
        '--surface-elevated': '#573c3c',
        '--border': 'rgba(182,146,118,0.26)',
        '--border-strong': 'rgba(218,176,126,0.44)',
        '--text': '#f5ece6',
        '--text-soft': '#e0cfc3',
        '--muted': '#b59d92',
        '--accent': '#507558',
        '--accent-ink': '#f4f8f4',
        '--accent-soft': 'rgba(80,117,88,0.26)',
        '--nav-bg': 'rgba(33,0,0,0.90)',
        '--card-backdrop': 'blur(8px)',
        '--privacy-bg': '#2f1616',
        '--privacy-surface': '#3f2222',
        '--privacy-border': 'rgba(80,117,88,0.40)',
        '--privacy-text': '#ecdcd1',
        '--privacy-muted': '#b89d8d'
      }
    },
    {
      id: 'sea-mist-celadon',
      tier: 'lite',
      mode: 'dark',
      fxId: 'celadon-aurora',
      fxName: { 'zh-TW': '深海極光潮汐', 'zh-CN': '深海极光潮汐', en: 'Abyssal Celadon Tide', ja: '深海極光の潮汐' },
      fxDesc: { 'zh-TW': '青藍水波光影層層折射＋緩緩上升的珍珠氣泡光斑', 'zh-CN': '青蓝水波光影层层折射＋缓缓上升的珍珠气泡光斑', en: 'Layered teal caustic waves & luminous rising pearl bubbles', ja: '幾重にも屈折する青藍の波光と静かに昇る真珠の気泡' },
      swatch: ['#102329', '#324b63', '#58a6b8'],
      name: { 'zh-TW': '海霧青瓷 (Sea Mist Celadon)', 'zh-CN': '海雾青瓷 (Sea Mist Celadon)', en: 'Sea Mist Celadon', ja: '海霧青磁 (Sea Mist Celadon)' },
      desc: { 'zh-TW': '潮汐、青瓷釉面與海風草本，深海青藍配礦物霧感。', 'zh-CN': '潮汐、青瓷釉面与海风草本，深海青蓝配矿物雾感。', en: 'Tides, celadon glaze, and sea-breeze botanicals — deep ocean teal with mineral mist.', ja: '潮汐と青磁の釉薬、海風ハーブ。深海青藍と鉱物の涼感。' },
      vars: {
        '--bg': '#102329',
        '--surface': '#324b63',
        '--surface-glass': 'rgba(50,75,99,0.86)',
        '--surface-2': 'rgba(40,62,84,0.88)',
        '--surface-elevated': '#3d5c78',
        '--border': 'rgba(88,166,184,0.26)',
        '--border-strong': 'rgba(88,166,184,0.48)',
        '--text': '#eaf5f8',
        '--text-soft': '#c9e2ea',
        '--muted': '#8eb3c2',
        '--accent': '#58a6b8',
        '--accent-ink': '#09181d',
        '--accent-soft': 'rgba(88,166,184,0.20)',
        '--nav-bg': 'rgba(16,35,41,0.90)',
        '--card-backdrop': 'blur(8px)',
        '--privacy-bg': '#18313d',
        '--privacy-surface': '#244152',
        '--privacy-border': 'rgba(88,166,184,0.34)',
        '--privacy-text': '#d9eef4',
        '--privacy-muted': '#8eb4c2'
      }
    },
    {
      id: 'glacier-white-tea',
      tier: 'lite',
      mode: 'light',
      fxId: 'glacier-prism',
      fxName: { 'zh-TW': '水晶稜鏡晨光', 'zh-CN': '水晶棱镜晨光', en: 'Crystal Prism Daylight', ja: '水晶プリズムの朝光' },
      fxDesc: { 'zh-TW': '斜向穿過畫面的青瓷光束折射＋如花瓣與冰晶般飄落的珠光微粒', 'zh-CN': '斜向穿过画面的青瓷光束折射＋如花瓣与冰晶般飘落的珠光微粒', en: 'Diagonal celadon prism sunbeams & pearlescent ice-petal motes', ja: '斜めに差し込む青磁の光束と花弁・氷晶のように舞う真珠光粒' },
      swatch: ['#ffffff', '#fff2fe', '#82b3ac'],
      name: { 'zh-TW': '冰川白茶 (Glacier White Tea)', 'zh-CN': '冰川白茶 (Glacier White Tea)', en: 'Glacier White Tea', ja: '氷河白茶 (Glacier White Tea)' },
      desc: { 'zh-TW': '晨間白毫銀針與清冽空氣，全站唯一的日照留白主題。', 'zh-CN': '晨间白毫银针与清冽空气，全站唯一的日照留白主题。', en: 'Morning silver-needle white tea and crisp air — the sole sunlit gallery theme.', ja: '朝の白毫銀針と清冽な空気、全サイト唯一の陽光ホワイトテーマ。' },
      vars: {
        '--bg': '#ffffff',
        '--surface': '#fff2fe',
        '--surface-glass': 'rgba(255,242,254,0.88)',
        '--surface-2': 'rgba(247,236,247,0.90)',
        '--surface-elevated': '#f3e3f2',
        '--border': 'rgba(62,92,88,0.18)',
        '--border-strong': 'rgba(62,92,88,0.34)',
        '--text': '#1b2323',
        '--text-soft': '#344140',
        '--muted': '#5b6b6a',
        '--accent': '#82b3ac',
        '--accent-ink': '#0f1f1d',
        '--accent-soft': 'rgba(130,179,172,0.18)',
        '--nav-bg': 'rgba(255,255,255,0.90)',
        '--card-backdrop': 'blur(8px)',
        '--privacy-bg': '#f2f7f6',
        '--privacy-surface': '#e7f1ef',
        '--privacy-border': 'rgba(130,179,172,0.38)',
        '--privacy-text': '#1d2d2b',
        '--privacy-muted': '#526b67'
      }
    },
    {
      id: 'nocturne-rose',
      tier: 'lite',
      mode: 'dark',
      fxId: 'nocturne-rose',
      fxName: { 'zh-TW': '天鵝絨玫瑰星雨', 'zh-CN': '天鹅绒玫瑰星雨', en: 'Velvet Rose Stardust', ja: 'ベルベット薔薇の星雨' },
      fxDesc: { 'zh-TW': '酒紅暗夜中流動的深紫紅絲絨光暈＋金紅交織的華麗光塵飄落', 'zh-CN': '酒红暗夜中流动的深紫红丝绒光晕＋金红交织的华丽光尘飘落', en: 'Flowing crimson-velvet midnight aura & gilded rose stardust rain', ja: '深紅の暗夜に揺らぐ紫紅ベルベット光と金紅の星塵の雨' },
      swatch: ['#210000', '#421c2e', '#68755e'],
      name: { 'zh-TW': '暗夜薔薇 (Nocturne Rose)', 'zh-CN': '暗夜蔷薇 (Nocturne Rose)', en: 'Nocturne Rose', ja: '暗夜薔薇 (Nocturne Rose)' },
      desc: { 'zh-TW': '酒紅絲絨、荊棘葉與午夜玫瑰，深邃華麗的暗房玫瑰莊園。', 'zh-CN': '酒红丝绒、荆棘叶与午夜玫瑰，深邃华丽的暗房玫瑰庄园。', en: 'Burgundy velvet, thorn-stem moss, and midnight rose in an opulent darkroom.', ja: 'ワインレッドのベルベットと荊の葉、深夜の薔薇が咲く濃密な暗室。' },
      vars: {
        '--bg': '#210000',
        '--surface': '#421c2e',
        '--surface-glass': 'rgba(66,28,46,0.88)',
        '--surface-2': 'rgba(82,36,58,0.88)',
        '--surface-elevated': '#5c2842',
        '--border': 'rgba(208,142,164,0.24)',
        '--border-strong': 'rgba(226,162,182,0.42)',
        '--text': '#f7e9ef',
        '--text-soft': '#e3c7d3',
        '--muted': '#b592a2',
        '--accent': '#68755e',
        '--accent-ink': '#f4f7f2',
        '--accent-soft': 'rgba(104,117,94,0.26)',
        '--nav-bg': 'rgba(33,0,0,0.90)',
        '--card-backdrop': 'blur(8px)',
        '--privacy-bg': '#2d1320',
        '--privacy-surface': '#3d1b2c',
        '--privacy-border': 'rgba(104,117,94,0.42)',
        '--privacy-text': '#eedbe3',
        '--privacy-muted': '#b591a1'
      }
    }
  ];

  /* --------------------------------------------------------------------------
     8 Per-Post Visual Effects (1 Standard + 7 Pro incl. Luxury Relief Texture FX)
     -------------------------------------------------------------------------- */
  const POST_VISUAL_EFFECTS = [
    {
      id: 'none',
      tier: 'free',
      icon: '○',
      name: { 'zh-TW': '無特效', 'zh-CN': '无特效', en: 'Standard', ja: '標準' },
      desc: { 'zh-TW': '標準卡片', 'zh-CN': '标准卡片', en: 'Standard card', ja: '標準カード' }
    },
    {
      id: 'luxury-texture',
      tier: 'pro',
      icon: '👑',
      name: { 'zh-TW': '奢華浮雕紋路', 'zh-CN': '奢华浮雕纹路', en: 'Luxury Relief Texture', ja: '豪華レリーフ紋様' },
      desc: { 'zh-TW': '大馬士革／大理石金脈／和紙金箔＋自訂流光色', 'zh-CN': '大马士革／大理石金脉／和纸金箔＋自订流光色', en: 'Damask / Obsidian Marble / Gold Velvet + Custom Color', ja: 'ダマスク／大理石金脈／金箔ベルベット＋自由配色' }
    },
    {
      id: 'amber-foil',
      tier: 'pro',
      icon: '✦',
      name: { 'zh-TW': '琥珀金箔流光', 'zh-CN': '琥珀金箔流光', en: 'Amber Foil Shimmer', ja: '琥珀金箔シマー' },
      desc: { 'zh-TW': '卡片外框暖金流光緩慢巡遊', 'zh-CN': '卡片外框暖金流光缓慢巡游', en: 'Warm gold foil rim gliding slowly', ja: '枠線を巡る柔らかな琥珀金の光' }
    },
    {
      id: 'obsidian-velvet',
      tier: 'pro',
      icon: '◈',
      name: { 'zh-TW': '黑曜絲絨光澤', 'zh-CN': '黑曜丝绒光泽', en: 'Obsidian Velvet', ja: '黒曜ベルベット' },
      desc: { 'zh-TW': '深邃絲絨漸層與柔和暗光折射', 'zh-CN': '深邃丝绒渐变与柔和暗光折射', en: 'Deep velvet sheen & soft refraction', ja: '深いベルベットの艶と静かな屈折光' }
    },
    {
      id: 'frosted-mist',
      tier: 'pro',
      icon: '❄',
      name: { 'zh-TW': '冷霧磨砂玻璃', 'zh-CN': '冷雾磨砂玻璃', en: 'Frosted Ice Glass', ja: '冷霧フロストガラス' },
      desc: { 'zh-TW': '高冷半透明冰霧磨砂玻璃質感', 'zh-CN': '高冷半透明冰雾磨砂玻璃质感', en: 'Translucent cool frosted glass', ja: '半透明の氷霧すりガラス質感' }
    },
    {
      id: 'incense-wisp',
      tier: 'pro',
      icon: '⌇',
      name: { 'zh-TW': '線香青煙微韻', 'zh-CN': '线香青烟微韵', en: 'Incense Smoke Wisp', ja: '線香のゆらぎ煙' },
      desc: { 'zh-TW': '右上角極淡半透明線香緩慢上升', 'zh-CN': '右上角极淡半透明线香缓慢上升', en: 'Delicate corner wisp rising gently', ja: '右上に静かに立ち昇る淡い薫煙' }
    },
    {
      id: 'washi-frame',
      tier: 'pro',
      icon: '▣',
      name: { 'zh-TW': '手抄和紙壓紋', 'zh-CN': '手抄和纸压纹', en: 'Handmade Washi', ja: '手漉き和紙フレーム' },
      desc: { 'zh-TW': '細膩和紙纖維紋理與雜誌雙層細線框', 'zh-CN': '细腻和纸纤维纹理与杂志双层细线框', en: 'Washi grain & editorial double frame', ja: '繊細な和紙繊維と二重罫線フレーム' }
    },
    {
      id: 'silver-stardust',
      tier: 'pro',
      icon: '✧',
      name: { 'zh-TW': '銀箔星塵微光', 'zh-CN': '银箔星尘微光', en: 'Silver Foil Stardust', ja: '銀箔スターダスト' },
      desc: { 'zh-TW': '卡片深處微米級銀白光塵緩慢漂浮', 'zh-CN': '卡片深处微米级银白光尘缓慢漂浮', en: 'Micro silver dust motes drifting', ja: 'カードの奥で静かに舞う微細な銀塵' }
    }
  ];

  const LUXURY_TEXTURES = [
    { id: 'damask', name: { 'zh-TW': '大馬士革暗紋', 'zh-CN': '大马士革暗纹', en: 'Damask Relief', ja: 'ダマスク暗紋' } },
    { id: 'marble', name: { 'zh-TW': '黑曜石大理石金脈', 'zh-CN': '黑曜石大理石金脉', en: 'Obsidian Marble Veins', ja: '黒曜大理石・金脈' } },
    { id: 'gold-velvet', name: { 'zh-TW': '和紙金箔絲絨', 'zh-CN': '和纸金箔丝绒', en: 'Washi Gold Velvet', ja: '和紙金箔ベルベット' } }
  ];

  const LUXURY_COLORS = [
    { hex: '#D9B778', label: { 'zh-TW': '鍛金', 'zh-CN': '锻金', en: 'Brushed Gold', ja: '鍛金' } },
    { hex: '#D6989E', label: { 'zh-TW': '玫瑰金', 'zh-CN': '玫瑰金', en: 'Rose Gold', ja: 'ローズゴールド' } },
    { hex: '#C7D0DE', label: { 'zh-TW': '銀鉑', 'zh-CN': '银铂', en: 'Platinum', ja: 'プラチナ' } },
    { hex: '#8EB59E', label: { 'zh-TW': '苔翠', 'zh-CN': '苔翠', en: 'Hinoki Jade', ja: '苔翡翠' } },
    { hex: '#BBAEE0', label: { 'zh-TW': '暮紫', 'zh-CN': '暮紫', en: 'Iris Violet', ja: '鳶尾紫' } }
  ];

  /* Popular Country / City Quick Shortcuts for Region Filter */
  const POPULAR_REGION_SHORTCUTS = [
    { id: 'all', mode: 'all', codes: [], label: { 'zh-TW': '🌐 全部 52 國', 'zh-CN': '🌐 全部 52 国', en: '🌐 All 52 Regions', ja: '🌐 全52地域' } },
    { id: 'tw', mode: 'custom', codes: ['TW'], label: { 'zh-TW': '🇹🇼 台灣（台北／新北／台中／高雄）', 'zh-CN': '🇹🇼 台湾（台北／新北／台中／高雄）', en: '🇹🇼 Taiwan (Taipei / New Taipei / Taichung / Kaohsiung)', ja: '🇹🇼 台湾（台北・新北・台中・高雄）' } },
    { id: 'jp', mode: 'custom', codes: ['JP'], label: { 'zh-TW': '🇯🇵 日本（東京／京都／大阪）', 'zh-CN': '🇯🇵 日本（东京／京都／大阪）', en: '🇯🇵 Japan (Tokyo / Kyoto / Osaka)', ja: '🇯🇵 日本（東京・京都・大阪）' } },
    { id: 'hk', mode: 'custom', codes: ['HK'], label: { 'zh-TW': '🇭🇰 香港', 'zh-CN': '🇭🇰 香港', en: '🇭🇰 Hong Kong', ja: '🇭🇰 香港' } },
    { id: 'sg', mode: 'custom', codes: ['SG'], label: { 'zh-TW': '🇸🇬 新加坡', 'zh-CN': '🇸🇬 新加坡', en: '🇸🇬 Singapore', ja: '🇸🇬 シンガポール' } },
    { id: 'us', mode: 'custom', codes: ['US'], label: { 'zh-TW': '🇺🇸 美國', 'zh-CN': '🇺🇸 美国', en: '🇺🇸 United States', ja: '🇺🇸 アメリカ' } },
    { id: 'gb', mode: 'custom', codes: ['GB'], label: { 'zh-TW': '🇬🇧 英國', 'zh-CN': '🇬🇧 英国', en: '🇬🇧 United Kingdom', ja: '🇬🇧 イギリス' } },
    { id: 'fr', mode: 'custom', codes: ['FR'], label: { 'zh-TW': '🇫🇷 法國', 'zh-CN': '🇫🇷 法国', en: '🇫🇷 France', ja: '🇫🇷 フランス' } }
  ];

  /* --------------------------------------------------------------------------
     COUNTRIES_52 — Exactly 52 Countries & Regions
     -------------------------------------------------------------------------- */
  const COUNTRIES_52 = [
    { code: 'TW', flag: '🇹🇼', name: { 'zh-TW': '台灣', 'zh-CN': '台湾', en: 'Taiwan' } },
    { code: 'JP', flag: '🇯🇵', name: { 'zh-TW': '日本', 'zh-CN': '日本', en: 'Japan' } },
    { code: 'KR', flag: '🇰🇷', name: { 'zh-TW': '南韓', 'zh-CN': '韩国', en: 'South Korea' } },
    { code: 'HK', flag: '🇭🇰', name: { 'zh-TW': '香港', 'zh-CN': '香港', en: 'Hong Kong' } },
    { code: 'MO', flag: '🇲🇴', name: { 'zh-TW': '澳門', 'zh-CN': '澳门', en: 'Macau' } },
    { code: 'CN', flag: '🇨🇳', name: { 'zh-TW': '中國大陸', 'zh-CN': '中国大陆', en: 'China' } },
    { code: 'SG', flag: '🇸🇬', name: { 'zh-TW': '新加坡', 'zh-CN': '新加坡', en: 'Singapore' } },
    { code: 'MY', flag: '🇲🇾', name: { 'zh-TW': '馬來西亞', 'zh-CN': '马来西亚', en: 'Malaysia' } },
    { code: 'TH', flag: '🇹🇭', name: { 'zh-TW': '泰國', 'zh-CN': '泰国', en: 'Thailand' } },
    { code: 'VN', flag: '🇻🇳', name: { 'zh-TW': '越南', 'zh-CN': '越南', en: 'Vietnam' } },
    { code: 'PH', flag: '🇵🇭', name: { 'zh-TW': '菲律賓', 'zh-CN': '菲律宾', en: 'Philippines' } },
    { code: 'ID', flag: '🇮🇩', name: { 'zh-TW': '印尼', 'zh-CN': '印尼', en: 'Indonesia' } },
    { code: 'IN', flag: '🇮🇳', name: { 'zh-TW': '印度', 'zh-CN': '印度', en: 'India' } },
    { code: 'AU', flag: '🇦🇺', name: { 'zh-TW': '澳洲', 'zh-CN': '澳大利亚', en: 'Australia' } },
    { code: 'NZ', flag: '🇳🇿', name: { 'zh-TW': '紐西蘭', 'zh-CN': '新西兰', en: 'New Zealand' } },
    { code: 'FR', flag: '🇫🇷', name: { 'zh-TW': '法國', 'zh-CN': '法国', en: 'France' } },
    { code: 'IT', flag: '🇮🇹', name: { 'zh-TW': '義大利', 'zh-CN': '意大利', en: 'Italy' } },
    { code: 'GB', flag: '🇬🇧', name: { 'zh-TW': '英國', 'zh-CN': '英国', en: 'United Kingdom' } },
    { code: 'DE', flag: '🇩🇪', name: { 'zh-TW': '德國', 'zh-CN': '德国', en: 'Germany' } },
    { code: 'ES', flag: '🇪🇸', name: { 'zh-TW': '西班牙', 'zh-CN': '西班牙', en: 'Spain' } },
    { code: 'CH', flag: '🇨🇭', name: { 'zh-TW': '瑞士', 'zh-CN': '瑞士', en: 'Switzerland' } },
    { code: 'NL', flag: '🇳🇱', name: { 'zh-TW': '荷蘭', 'zh-CN': '荷兰', en: 'Netherlands' } },
    { code: 'BE', flag: '🇧🇪', name: { 'zh-TW': '比利時', 'zh-CN': '比利时', en: 'Belgium' } },
    { code: 'SE', flag: '🇸🇪', name: { 'zh-TW': '瑞典', 'zh-CN': '瑞典', en: 'Sweden' } },
    { code: 'NO', flag: '🇳🇴', name: { 'zh-TW': '挪威', 'zh-CN': '挪威', en: 'Norway' } },
    { code: 'DK', flag: '🇩🇰', name: { 'zh-TW': '丹麥', 'zh-CN': '丹麦', en: 'Denmark' } },
    { code: 'FI', flag: '🇫🇮', name: { 'zh-TW': '芬蘭', 'zh-CN': '芬兰', en: 'Finland' } },
    { code: 'AT', flag: '🇦🇹', name: { 'zh-TW': '奧地利', 'zh-CN': '奥地利', en: 'Austria' } },
    { code: 'PT', flag: '🇵🇹', name: { 'zh-TW': '葡萄牙', 'zh-CN': '葡萄牙', en: 'Portugal' } },
    { code: 'IE', flag: '🇮🇪', name: { 'zh-TW': '愛爾蘭', 'zh-CN': '爱尔兰', en: 'Ireland' } },
    { code: 'PL', flag: '🇵🇱', name: { 'zh-TW': '波蘭', 'zh-CN': '波兰', en: 'Poland' } },
    { code: 'CZ', flag: '🇨🇿', name: { 'zh-TW': '捷克', 'zh-CN': '捷克', en: 'Czechia' } },
    { code: 'GR', flag: '🇬🇷', name: { 'zh-TW': '希臘', 'zh-CN': '希腊', en: 'Greece' } },
    { code: 'HU', flag: '🇭🇺', name: { 'zh-TW': '匈牙利', 'zh-CN': '匈牙利', en: 'Hungary' } },
    { code: 'RO', flag: '🇷🇴', name: { 'zh-TW': '羅馬尼亞', 'zh-CN': '罗马尼亚', en: 'Romania' } },
    { code: 'HR', flag: '🇭🇷', name: { 'zh-TW': '克羅埃西亞', 'zh-CN': '克罗地亚', en: 'Croatia' } },
    { code: 'IS', flag: '🇮🇸', name: { 'zh-TW': '冰島', 'zh-CN': '冰岛', en: 'Iceland' } },
    { code: 'TR', flag: '🇹🇷', name: { 'zh-TW': '土耳其', 'zh-CN': '土耳其', en: 'Turkey' } },
    { code: 'AE', flag: '🇦🇪', name: { 'zh-TW': '阿聯酋', 'zh-CN': '阿联酋', en: 'UAE' } },
    { code: 'SA', flag: '🇸🇦', name: { 'zh-TW': '沙烏地阿拉伯', 'zh-CN': '沙特阿拉伯', en: 'Saudi Arabia' } },
    { code: 'QA', flag: '🇶🇦', name: { 'zh-TW': '卡達', 'zh-CN': '卡塔尔', en: 'Qatar' } },
    { code: 'OM', flag: '🇴🇲', name: { 'zh-TW': '阿曼', 'zh-CN': '阿曼', en: 'Oman' } },
    { code: 'IL', flag: '🇮🇱', name: { 'zh-TW': '以色列', 'zh-CN': '以色列', en: 'Israel' } },
    { code: 'US', flag: '🇺🇸', name: { 'zh-TW': '美國', 'zh-CN': '美国', en: 'United States' } },
    { code: 'CA', flag: '🇨🇦', name: { 'zh-TW': '加拿大', 'zh-CN': '加拿大', en: 'Canada' } },
    { code: 'MX', flag: '🇲🇽', name: { 'zh-TW': '墨西哥', 'zh-CN': '墨西哥', en: 'Mexico' } },
    { code: 'BR', flag: '🇧🇷', name: { 'zh-TW': '巴西', 'zh-CN': '巴西', en: 'Brazil' } },
    { code: 'AR', flag: '🇦🇷', name: { 'zh-TW': '阿根廷', 'zh-CN': '阿根廷', en: 'Argentina' } },
    { code: 'CL', flag: '🇨🇱', name: { 'zh-TW': '智利', 'zh-CN': '智利', en: 'Chile' } },
    { code: 'CO', flag: '🇨🇴', name: { 'zh-TW': '哥倫比亞', 'zh-CN': '哥伦比亚', en: 'Colombia' } },
    { code: 'ZA', flag: '🇿🇦', name: { 'zh-TW': '南非', 'zh-CN': '南非', en: 'South Africa' } },
    { code: 'MA', flag: '🇲🇦', name: { 'zh-TW': '摩洛哥', 'zh-CN': '摩洛哥', en: 'Morocco' } }
  ];

  /* --------------------------------------------------------------------------
     Open-Meteo 7-Day Weather Forecast & Geocoding City Search API
     -------------------------------------------------------------------------- */
  const QUICK_CITIES = [
    { name: '新北市中和區', nameEn: 'Zhonghe, New Taipei', country: 'TW', lat: 24.9994, lon: 121.4988, timezone: 'Asia/Taipei' },
    { name: '台北市大安區', nameEn: 'Da’an, Taipei', country: 'TW', lat: 25.0267, lon: 121.5435, timezone: 'Asia/Taipei' },
    { name: '台中市西區', nameEn: 'West Dist., Taichung', country: 'TW', lat: 24.1422, lon: 120.6635, timezone: 'Asia/Taipei' },
    { name: '高雄市鼓山區', nameEn: 'Gushan, Kaohsiung', country: 'TW', lat: 22.6566, lon: 120.2816, timezone: 'Asia/Taipei' },
    { name: '東京', nameEn: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503, timezone: 'Asia/Tokyo' },
    { name: '京都', nameEn: 'Kyoto', country: 'JP', lat: 35.0116, lon: 135.7681, timezone: 'Asia/Tokyo' },
    { name: '大阪', nameEn: 'Osaka', country: 'JP', lat: 34.6937, lon: 135.5023, timezone: 'Asia/Tokyo' },
    { name: '香港', nameEn: 'Hong Kong', country: 'HK', lat: 22.3193, lon: 114.1694, timezone: 'Asia/Hong_Kong' },
    { name: '新加坡', nameEn: 'Singapore', country: 'SG', lat: 1.3521, lon: 103.8198, timezone: 'Asia/Singapore' },
    { name: '巴黎', nameEn: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522, timezone: 'Europe/Paris' },
    { name: '倫敦', nameEn: 'London', country: 'GB', lat: 51.5072, lon: -0.1276, timezone: 'Europe/London' },
    { name: '紐約', nameEn: 'New York', country: 'US', lat: 40.7128, lon: -74.0060, timezone: 'America/New_York' }
  ];

  function mapWmoWeather(code, lang) {
    const l = lang || 'zh-TW';
    const table = [
      { codes: [0], kind: 'sun', icon: '☀️', 'zh-TW': '晴朗', 'zh-CN': '晴朗', en: 'Clear', ja: '快晴' },
      { codes: [1, 2], kind: 'partly', icon: '⛅', 'zh-TW': '晴時多雲', 'zh-CN': '晴间多云', en: 'Partly Cloudy', ja: '晴れ時々曇り' },
      { codes: [3], kind: 'cloud', icon: '☁️', 'zh-TW': '陰天', 'zh-CN': '阴天', en: 'Overcast', ja: '曇り' },
      { codes: [45, 48], kind: 'fog', icon: '🌫️', 'zh-TW': '薄霧', 'zh-CN': '薄雾', en: 'Foggy', ja: '霧' },
      { codes: [51, 53, 55, 56, 57], kind: 'rain', icon: '🌦️', 'zh-TW': '毛毛雨', 'zh-CN': '毛毛雨', en: 'Drizzle', ja: '霧雨' },
      { codes: [61, 63, 65, 66, 67, 80, 81, 82], kind: 'rain', icon: '🌧️', 'zh-TW': '陣雨', 'zh-CN': '阵雨', en: 'Rain', ja: '雨' },
      { codes: [71, 73, 75, 77, 85, 86], kind: 'snow', icon: '❄️', 'zh-TW': '降雪', 'zh-CN': '降雪', en: 'Snow', ja: '雪' },
      { codes: [95, 96, 99], kind: 'storm', icon: '⛈️', 'zh-TW': '雷陣雨', 'zh-CN': '雷阵雨', en: 'Thunderstorm', ja: '雷雨' }
    ];
    const hit = table.find((item) => item.codes.includes(Number(code))) || table[1];
    return { kind: hit.kind, icon: hit.icon, label: hit[l] || hit['zh-TW'] };
  }

  function getScentWeatherTip(tempMax, humidity, rainProb, lang) {
    const l = lang || 'zh-TW';
    if (rainProb >= 60) {
      return {
        'zh-TW': '雨勢偏高，適合茶香、岩蘭草、潮濕苔蘚或清透白麝香。',
        'zh-CN': '雨势偏高，适合茶香、岩兰草、潮湿苔藓或清透白麝香。',
        en: 'High rain chance — ideal for tea, vetiver, damp moss, or sheer white musk.',
        ja: '雨模様の日はお茶、ベチバー、苔や透明なホワイトムスクがよく映えます。'
      }[l] || '';
    }
    if (tempMax >= 28 || humidity >= 78) {
      return {
        'zh-TW': '溫濕度偏高，建議柑橘古龍、無花果葉或低劑量礦物木質。',
        'zh-CN': '温湿度偏高，建议柑橘古龙、无花果叶或低剂量矿物木质。',
        en: 'Warm & humid — citrus colognes, fig leaf, or sheer mineral woods shine.',
        ja: '高温多湿にはシトラスコロン、フィグリーフ、軽やかなミネラルウッドが好適。'
      }[l] || '';
    }
    if (tempMax <= 18) {
      return {
        'zh-TW': '氣溫涼爽，適合焚香、乾燥雪松、琥珀、皮革或辛香玫瑰。',
        'zh-CN': '气温凉爽，适合焚香、干燥雪松、琥珀、皮革或辛香玫瑰。',
        en: 'Cool air — great for incense, dry cedar, amber, leather, or spiced rose.',
        ja: '肌寒い空気にはインセンス、ドライシダー、アンバーやレザーが美しく香ります。'
      }[l] || '';
    }
    return {
      'zh-TW': '氣候舒爽，花香木質、鳶尾粉感與中性茶木皆表現穩定。',
      'zh-CN': '气候舒爽，花香木质、鸢尾粉感与中性茶木皆表现稳定。',
      en: 'Mild conditions — woody florals, powdery iris, and tea-woods project cleanly.',
      ja: '穏やかな陽気にはウッディフローラル、パウダリーアイリス、ティーウッドが安定。'
    }[l] || '';
  }

  async function fetchWeeklyWeather(lat, lon) {
    const url =
      'https://api.open-meteo.com/v1/forecast' +
      '?latitude=' + encodeURIComponent(lat) +
      '&longitude=' + encodeURIComponent(lon) +
      '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,precipitation_probability_max,wind_speed_10m_max' +
      '&timezone=auto&forecast_days=7';

    const res = await fetch(url);
    if (!res.ok) throw new Error('Open-Meteo HTTP ' + res.status);
    const data = await res.json();

    const days = (data.daily && data.daily.time ? data.daily.time : []).map((dateStr, idx) => ({
      date: dateStr,
      weatherCode: data.daily.weather_code[idx],
      tempMax: Math.round(data.daily.temperature_2m_max[idx]),
      tempMin: Math.round(data.daily.temperature_2m_min[idx]),
      humidity: data.daily.relative_humidity_2m_mean
        ? Math.round(data.daily.relative_humidity_2m_mean[idx])
        : (data.current ? Math.round(data.current.relative_humidity_2m) : 68),
      rainProb: data.daily.precipitation_probability_max
        ? Math.round(data.daily.precipitation_probability_max[idx] || 0)
        : 0,
      wind: data.daily.wind_speed_10m_max ? Math.round(data.daily.wind_speed_10m_max[idx] || 8) : 8
    }));

    return {
      source: 'open-meteo',
      timezone: data.timezone || 'Asia/Taipei',
      current: data.current
        ? {
            temp: Math.round(data.current.temperature_2m),
            feelsLike: Math.round(data.current.apparent_temperature != null ? data.current.apparent_temperature : data.current.temperature_2m),
            humidity: Math.round(data.current.relative_humidity_2m),
            wind: Math.round(data.current.wind_speed_10m || 6),
            weatherCode: data.current.weather_code
          }
        : null,
      days
    };
  }

  function formatCleanPlaceLabel(r, lang) {
    const parts = [];
    const countryName = r.country || r.country_code || '';
    if (countryName) parts.push(countryName);
    if (r.admin1 && r.admin1 !== r.name) parts.push(r.admin1);
    if (r.admin2 && r.admin2 !== r.admin1 && r.admin2 !== r.name) parts.push(r.admin2);
    if (r.name) parts.push(r.name);
    return parts.filter(Boolean).join(' · ') || r.name || '';
  }

  async function searchWeatherCities(query, lang) {
    const q = (query || '').trim();
    if (!q) {
      return QUICK_CITIES.slice(0, 8).map((c) => ({
        name: c.name,
        nameEn: c.nameEn,
        country: c.country,
        lat: c.lat,
        lon: c.lon,
        timezone: c.timezone || 'auto'
      }));
    }

    const qLower = q.toLowerCase();
    const localHits = QUICK_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(qLower) ||
        c.nameEn.toLowerCase().includes(qLower)
    );

    try {
      const apiLang = lang === 'en' ? 'en' : lang === 'ja' ? 'ja' : 'zh';
      const url =
        'https://geocoding-api.open-meteo.com/v1/search?name=' +
        encodeURIComponent(q) +
        '&count=10&language=' +
        apiLang +
        '&format=json';
      const res = await fetch(url);
      if (!res.ok) throw new Error('Geocoding HTTP ' + res.status);
      const data = await res.json();
      const remoteHits = (data.results || []).map((r) => {
        const cleanLabel = formatCleanPlaceLabel(r, lang);
        return {
          name: cleanLabel,
          nameEn: cleanLabel,
          shortName: r.name || cleanLabel,
          country: r.country_code || '',
          countryName: r.country || '',
          admin1: r.admin1 || '',
          lat: r.latitude,
          lon: r.longitude,
          timezone: r.timezone || 'auto'
        };
      });
      const merged = [...remoteHits];
      localHits.forEach((lh) => {
        const dup = merged.some(
          (m) => Math.abs(m.lat - lh.lat) < 0.04 && Math.abs(m.lon - lh.lon) < 0.04
        );
        if (!dup) merged.push(lh);
      });
      return merged.slice(0, 10);
    } catch (_err) {
      return localHits;
    }
  }

  global.KODO_CONFIG = KODO_CONFIG;
  global.THEMES = THEMES;
  global.POST_VISUAL_EFFECTS = POST_VISUAL_EFFECTS;
  global.LUXURY_TEXTURES = LUXURY_TEXTURES;
  global.LUXURY_COLORS = LUXURY_COLORS;
  global.POPULAR_REGION_SHORTCUTS = POPULAR_REGION_SHORTCUTS;
  global.COUNTRIES_52 = COUNTRIES_52;
  global.QUICK_CITIES = QUICK_CITIES;
  global.mapWmoWeather = mapWmoWeather;
  global.getScentWeatherTip = getScentWeatherTip;
  global.fetchWeeklyWeather = fetchWeeklyWeather;
  global.searchWeatherCities = searchWeatherCities;
})(window);
