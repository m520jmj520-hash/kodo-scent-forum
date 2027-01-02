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
          'zh-TW': '全套預設主題（固定色票）· 完整論壇／SOTD／私人用香日曆 · 含廣告位',
          'zh-CN': '全套默认主题（固定色票）· 完整论坛／SOTD／私人用香日历 · 含广告位',
          en: 'All Preset Themes (fixed palette) · Full Forum, SOTD & Private Calendar · Ads',
          ja: '全プリセットテーマ（固定配色）・フォーラム／SOTD／非公開香り日記・広告あり'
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
          'zh-TW': '全站去廣告 · 全套預設主題自由切換',
          'zh-CN': '全站去广告 · 全套默认主题自由切换',
          en: 'Ad-free across the site · Switch all preset themes freely',
          ja: '全サイト広告非表示・全プリセットテーマ切替'
        },
        proThemes: false,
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
          'zh-TW': '全站去廣告 · 永久環境動態特效 · 調色盤自訂與專屬主題 · 全站字體切換 · 貼文卡片特效與紋理',
          'zh-CN': '全站去广告 · 永久环境动态特效 · 调色盘自订与专属主题 · 全站字体切换 · 帖子卡片特效与纹理',
          en: 'Ad-free · Permanent Ambient FX · Custom Palette & Themes · Site Typography · Post Card FX & Textures',
          ja: '広告非表示・環境モーションFX常時ON・配色カスタム＆独自テーマ・書体切替・投稿カードFX＆質感'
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
      tier: 'free',
      mode: 'dark',
      fxId: 'forest-aurora',
      fxName: { 'zh-TW': '極光冷杉林海', 'zh-CN': '极光冷杉林海', en: 'Aurora Hinoki Canopy', ja: '極光・冷杉の林海' },
      fxDesc: { 'zh-TW': '翡翠薄霧光幕＋緩慢飄落的細長冷杉銀綠光塵', 'zh-CN': '翡翠薄雾光幕＋缓慢飘落的细长冷杉银绿光尘', en: 'Emerald mist veil & drifting slender silver-green conifer motes', ja: '翡翠の薄霧幕と静かに舞う銀緑の針葉光粒' },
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
      tier: 'free',
      mode: 'dark',
      fxId: 'iris-nebula',
      fxName: { 'zh-TW': '星塵紫霧殿堂', 'zh-CN': '星尘紫雾殿堂', en: 'Amethyst Stardust Hall', ja: '星塵・紫霧の殿堂' },
      fxDesc: { 'zh-TW': '細膩紫晶粉霧粒子懸浮微閃＋深紫暗夜光暈', 'zh-CN': '细腻紫晶粉雾粒子悬浮微闪＋深紫暗夜光晕', en: 'Fine amethyst powder mist & deep twilight violet glow', ja: '繊細な紫水晶の粉霧と深紫の夜光' },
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
      tier: 'free',
      mode: 'dark',
      fxId: 'amber-embers',
      fxName: { 'zh-TW': '金箔餘燼聖殿', 'zh-CN': '金箔余烬圣殿', en: 'Gilded Ember Sanctuary', ja: '金箔・余燼の聖殿' },
      fxDesc: { 'zh-TW': '由下往上飄升的暖金火星＋琥珀微光', 'zh-CN': '由下往上飘升的暖金火星＋琥珀微光', en: 'Rising warm-gold ember sparks & subtle amber rim glow', ja: '下から静かに昇る暖金の火の粉と琥珀の縁光' },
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
      tier: 'free',
      mode: 'dark',
      fxId: 'celadon-aurora',
      fxName: { 'zh-TW': '深海極光潮汐', 'zh-CN': '深海极光潮汐', en: 'Abyssal Celadon Tide', ja: '深海極光の潮汐' },
      fxDesc: { 'zh-TW': '青藍水波光影折射＋緩緩上浮的細小珍珠氣泡光斑', 'zh-CN': '青蓝水波光影折射＋缓缓上浮的细小珍珠气泡光斑', en: 'Layered teal caustic waves & rising fine pearl bubble glints', ja: '屈折する青藍の波光と静かに浮かぶ真珠の気泡' },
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
      id: 'sakura-white-tea',
      tier: 'free',
      mode: 'light',
      fxId: 'sakura-morning',
      fxName: { 'zh-TW': '初櫻晨光飄落', 'zh-CN': '初樱晨光飘落', en: 'Sakura Morning Drift', ja: '初桜の朝光' },
      fxDesc: { 'zh-TW': '斜向柔和晨光光束＋淡櫻粉與珠光花瓣微粒緩緩斜飄落下', 'zh-CN': '斜向柔和晨光光束＋淡樱粉与珠光花瓣微粒缓缓斜飘落下', en: 'Soft diagonal morning sunbeams & blush sakura petals drifting gently', ja: '斜めに差し込む朝の光と淡桜色の花びら微粒の舞い落ち' },
      swatch: ['#ffffff', '#fff2fe', '#82b3ac'],
      name: { 'zh-TW': '初櫻白茶 (Sakura White Tea)', 'zh-CN': '初樱白茶 (Sakura White Tea)', en: 'Sakura White Tea', ja: '初桜白茶 (Sakura White Tea)' },
      desc: { 'zh-TW': '淡櫻粉卡片與清冷白底，晨間茶湯般的透光留白主題。', 'zh-CN': '淡樱粉卡片与清冷白底，晨间茶汤般的透光留白主题。', en: 'Soft blush-pink cards over crisp white — sunlit morning white tea minimalism.', ja: '淡い桜色のカードと清らかな白底、朝の白茶のように透き通るテーマ。' },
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
      tier: 'free',
      mode: 'dark',
      fxId: 'nocturne-rose',
      fxName: { 'zh-TW': '天鵝絨玫瑰星雨', 'zh-CN': '天鹅绒玫瑰星雨', en: 'Velvet Rose Stardust', ja: 'ベルベット薔薇の星雨' },
      fxDesc: { 'zh-TW': '酒紅暗夜絲絨光暈＋深紅與暗金交織的玫瑰光塵飄落', 'zh-CN': '酒红暗夜丝绒光晕＋深红与暗金交织的玫瑰光尘飘落', en: 'Burgundy velvet midnight aura & crimson-gold rose dust falling', ja: '深紅の暗夜ベルベット光と深紅・暗金の薔薇光塵の雨' },
      swatch: ['#210000', '#421c2e', '#68755e'],
      name: { 'zh-TW': '暗夜薔薇 (Nocturne Rose)', 'zh-CN': '暗夜蔷薇 (Nocturne Rose)', en: 'Nocturne Rose', ja: '暗夜薔薇 (Nocturne Rose)' },
      desc: { 'zh-TW': '酒紅絲絨、荊棘葉與午夜玫瑰，深邃克制的暗房玫瑰調。', 'zh-CN': '酒红丝绒、荆棘叶与午夜玫瑰，深邃克制的暗房玫瑰调。', en: 'Burgundy velvet, thorn-stem moss, and midnight rose in a poised darkroom.', ja: 'ワインレッドのベルベットと荊の葉、深夜の薔薇が咲く静かな暗室。' },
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

  /* --------------------------------------------------------------------------
     Site Typography Presets (Default Free + 3 Pro Fonts)
     -------------------------------------------------------------------------- */
  const SITE_FONTS = [
    {
      id: 'sans-cool',
      tier: 'free',
      name: { 'zh-TW': '冷調黑體', 'zh-CN': '冷调黑体', en: 'Cool Sans', ja: 'クール・ゴシック' },
      sample: { 'zh-TW': '清晰克制 · 預設閱讀字體', 'zh-CN': '清晰克制 · 默认阅读字体', en: 'Crisp & restrained · Default', ja: '端正で見やすい標準書体' },
      family: "'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, sans-serif"
    },
    {
      id: 'ming-classic',
      tier: 'pro',
      name: { 'zh-TW': '古典明體／宋體', 'zh-CN': '古典明体／宋体', en: 'Classic Ming Serif', ja: '古典明朝体' },
      sample: { 'zh-TW': '書卷溫潤 · 香譜誌刊感', 'zh-CN': '书卷温润 · 香谱志刊感', en: 'Refined editorial Ming serif', ja: '香譜のような静謐な明朝' },
      family: "'Noto Serif TC', 'Songti TC', 'PMingLiU', Georgia, serif"
    },
    {
      id: 'editorial-serif',
      tier: 'pro',
      name: { 'zh-TW': '書卷襯線', 'zh-CN': '书卷衬线', en: 'Editorial Serif', ja: 'エディトリアル・セリフ' },
      sample: { 'zh-TW': '歐陸沙龍 · 細緻英文襯線', 'zh-CN': '欧陆沙龙 · 细致英文衬线', en: 'European salon literary serif', ja: '欧州サロン風の繊細なセリフ' },
      family: "'Cormorant Garamond', 'Noto Serif TC', Georgia, serif"
    },
    {
      id: 'minimal-mono',
      tier: 'pro',
      name: { 'zh-TW': '極簡等寬', 'zh-CN': '极简等宽', en: 'Minimal Mono', ja: 'ミニマル等幅' },
      sample: { 'zh-TW': '實驗室配方箋 · 冷靜俐落', 'zh-CN': '实验室配方笺 · 冷静利落', en: 'Apothecary formula monospace', ja: '調香処方箋のような等幅' },
      family: "'JetBrains Mono', 'Noto Sans TC', ui-monospace, SFMono-Regular, monospace"
    }
  ];

  /* 3-Mode Universal Texture Options for Every Pro Post Visual Effect */
  const POST_FX_TEXTURES = [
    { id: '0', name: { 'zh-TW': '0 紋理（無紋理）', 'zh-CN': '0 纹理（无纹理）', en: '0 Texture (Clean)', ja: '0 質感（なし）' } },
    { id: '1', name: { 'zh-TW': '紋理 1（細紙紋）', 'zh-CN': '纹理 1（细纸纹）', en: 'Texture 1 (Fine Paper)', ja: '質感 1（細和紙）' } },
    { id: '2', name: { 'zh-TW': '紋理 2（絲絨織紋）', 'zh-CN': '纹理 2（丝绒织纹）', en: 'Texture 2 (Silk Weave)', ja: '質感 2（絹織紋）' } }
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

  /* Popular Country Quick Shortcuts (Country-Only Filter) */
  const POPULAR_REGION_SHORTCUTS = [
    { id: 'all', mode: 'all', codes: [], label: { 'zh-TW': '🌐 全部 52 國', 'zh-CN': '🌐 全部 52 国', en: '🌐 All 52 Countries', ja: '🌐 全52カ国' } },
    { id: 'tw', mode: 'custom', codes: ['TW'], label: { 'zh-TW': '🇹🇼 台灣', 'zh-CN': '🇹🇼 台湾', en: '🇹🇼 Taiwan', ja: '🇹🇼 台湾' } },
    { id: 'jp', mode: 'custom', codes: ['JP'], label: { 'zh-TW': '🇯🇵 日本', 'zh-CN': '🇯🇵 日本', en: '🇯🇵 Japan', ja: '🇯🇵 日本' } },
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

  /* --------------------------------------------------------------------------
     Place Name Sanitizer (Traditional Chinese Normalization & Sensitive Term Strip)
     -------------------------------------------------------------------------- */
  const PLACE_SIMPLIFIED_MAP = [
    [/中国台湾省|中國台灣省|中國臺灣省/g, '台灣'],
    [/中国台湾|中國台灣|中國臺灣|中国臺灣/g, '台灣'],
    [/中国台北|中國台北|中國臺北|中华台北|中華台北|中華臺北/g, '台北'],
    [/台湾省|台灣省|臺灣省/g, '台灣'],
    [/Taiwan,\s*Province of China/gi, 'Taiwan'],
    [/Chinese Taipei/gi, 'Taipei'],
    [/台湾|臺灣/g, '台灣'],
    [/台北|臺北/g, '台北'],
    [/台中|臺中/g, '台中'],
    [/台南|臺南/g, '台南'],
    [/台东|臺東/g, '台東'],
    [/桃园/g, '桃園'],
    [/云林/g, '雲林'],
    [/嘉义/g, '嘉義'],
    [/屏东/g, '屏東'],
    [/花莲/g, '花蓮'],
    [/连江/g, '連江'],
    [/马祖/g, '馬祖'],
    [/万华/g, '萬華'],
    [/内湖/g, '內湖'],
    [/信义/g, '信義'],
    [/南港/g, '南港'],
    [/文山/g, '文山'],
    [/板桥/g, '板橋'],
    [/新庄/g, '新莊'],
    [/芦洲/g, '蘆洲'],
    [/树林/g, '樹林'],
    [/莺歌/g, '鶯歌'],
    [/三峡/g, '三峽'],
    [/万里/g, '萬里'],
    [/乌来/g, '烏來'],
    [/中坜/g, '中壢'],
    [/平镇/g, '平鎮'],
    [/龟山/g, '龜山'],
    [/芦竹/g, '蘆竹'],
    [/大园/g, '大園'],
    [/丰原/g, '豐原'],
    [/雾峰/g, '霧峰'],
    [/乌日/g, '烏日'],
    [/员林/g, '員林'],
    [/新营/g, '新營'],
    [/凤山/g, '鳳山'],
    [/左营/g, '左營'],
    [/前镇/g, '前鎮'],
    [/冈山/g, '岡山'],
    [/恒春/g, '恆春'],
    [/罗东/g, '羅東'],
    [/头城/g, '頭城'],
    [/苏澳/g, '蘇澳'],
    [/关山/g, '關山'],
    [/澳门/g, '澳門'],
    [/东京/g, '東京'],
    [/福冈/g, '福岡'],
    [/冲绳/g, '沖繩'],
    [/首尔/g, '首爾'],
    [/伦敦/g, '倫敦'],
    [/纽约/g, '紐約'],
    [/旧金山/g, '舊金山'],
    [/洛杉矶/g, '洛杉磯'],
    [/多伦多/g, '多倫多'],
    [/温哥华/g, '溫哥華'],
    [/马来西亚/g, '馬來西亞'],
    [/悉尼/g, '雪梨'],
    [/墨尔本/g, '墨爾本'],
    [/米兰/g, '米蘭'],
    [/罗马/g, '羅馬'],
    [/苏黎世/g, '蘇黎世'],
    [/维也纳/g, '維也納'],
    [/马德里/g, '馬德里'],
    [/巴塞罗那/g, '巴塞隆納'],
    [/广州/g, '廣州'],
    [/厦门/g, '廈門'],
    [/重庆/g, '重慶'],
    [/苏州/g, '蘇州'],
    [/武汉/g, '武漢'],
    [/区/g, '區'],
    [/县/g, '縣'],
    [/镇/g, '鎮'],
    [/乡/g, '鄉'],
    [/东/g, '東'],
    [/国/g, '國'],
    [/韩/g, '韓'],
    [/门/g, '門']
  ];

  function sanitizePlaceName(raw) {
    if (!raw) return '';
    let out = String(raw).trim();
    PLACE_SIMPLIFIED_MAP.forEach(([re, rep]) => {
      out = out.replace(re, rep);
    });
    // Remove duplicate adjacent segments separated by '·'
    const segs = out.split(/\s*·\s*/).map((s) => s.trim()).filter(Boolean);
    const dedup = [];
    segs.forEach((seg) => {
      if (!dedup.length || dedup[dedup.length - 1] !== seg) {
        dedup.push(seg);
      }
    });
    return dedup.join(' · ');
  }

  /* Comprehensive Taiwan Counties, Cities, Districts, Aliases & Postal Codes */
  const TW_LOCATIONS_INDEX = [
    // 台北市 (100-116)
    { name: '台灣 · 台北市 · 中正區', nameEn: 'Zhongzheng, Taipei, Taiwan', country: 'TW', lat: 25.0324, lon: 121.5180, timezone: 'Asia/Taipei', aliases: ['100', '台北', '台灣', 'taiwan', 'taipei', '北車', '台北車站', '中正'] },
    { name: '台灣 · 台北市 · 大安區', nameEn: 'Da’an, Taipei, Taiwan', country: 'TW', lat: 25.0267, lon: 121.5435, timezone: 'Asia/Taipei', aliases: ['106', '台北', '台灣', 'taiwan', 'taipei', '東區', '永康街', '大安'] },
    { name: '台灣 · 台北市 · 信義區', nameEn: 'Xinyi, Taipei, Taiwan', country: 'TW', lat: 25.0306, lon: 121.5701, timezone: 'Asia/Taipei', aliases: ['110', '台北', '台灣', 'taiwan', 'taipei', '101', '信義'] },
    { name: '台灣 · 台北市 · 中山區', nameEn: 'Zhongshan, Taipei, Taiwan', country: 'TW', lat: 25.0644, lon: 121.5335, timezone: 'Asia/Taipei', aliases: ['104', '台北', '台灣', 'taiwan', 'taipei', '赤峰街', '大直', '中山'] },
    { name: '台灣 · 台北市 · 松山區', nameEn: 'Songshan, Taipei, Taiwan', country: 'TW', lat: 25.0500, lon: 121.5576, timezone: 'Asia/Taipei', aliases: ['105', '台北', '台灣', 'taiwan', 'taipei', '民生社區', '松山'] },
    { name: '台灣 · 台北市 · 大同區', nameEn: 'Datong, Taipei, Taiwan', country: 'TW', lat: 25.0635, lon: 121.5130, timezone: 'Asia/Taipei', aliases: ['103', '台北', '台灣', '大稻埕', '迪化街', '大同'] },
    { name: '台灣 · 台北市 · 萬華區', nameEn: 'Wanhua, Taipei, Taiwan', country: 'TW', lat: 25.0319, lon: 121.4993, timezone: 'Asia/Taipei', aliases: ['108', '台北', '台灣', '西門町', '萬華', '万华'] },
    { name: '台灣 · 台北市 · 士林區', nameEn: 'Shilin, Taipei, Taiwan', country: 'TW', lat: 25.0928, lon: 121.5246, timezone: 'Asia/Taipei', aliases: ['111', '台北', '台灣', '天母', '士林'] },
    { name: '台灣 · 台北市 · 北投區', nameEn: 'Beitou, Taipei, Taiwan', country: 'TW', lat: 25.1320, lon: 121.5030, timezone: 'Asia/Taipei', aliases: ['112', '台北', '台灣', '北投'] },
    { name: '台灣 · 台北市 · 內湖區', nameEn: 'Neihu, Taipei, Taiwan', country: 'TW', lat: 25.0697, lon: 121.5889, timezone: 'Asia/Taipei', aliases: ['114', '台北', '台灣', '內湖', '内湖'] },
    { name: '台灣 · 台北市 · 南港區', nameEn: 'Nangang, Taipei, Taiwan', country: 'TW', lat: 25.0547, lon: 121.6069, timezone: 'Asia/Taipei', aliases: ['115', '台北', '台灣', '南港'] },
    { name: '台灣 · 台北市 · 文山區', nameEn: 'Wenshan, Taipei, Taiwan', country: 'TW', lat: 24.9896, lon: 121.5704, timezone: 'Asia/Taipei', aliases: ['116', '台北', '台灣', '木柵', '景美', '文山'] },
    // 新北市 (207-253)
    { name: '台灣 · 新北市 · 中和區', nameEn: 'Zhonghe, New Taipei, Taiwan', country: 'TW', lat: 24.9994, lon: 121.4988, timezone: 'Asia/Taipei', aliases: ['235', '新北', '雙北', '台灣', 'taiwan', '中和'] },
    { name: '台灣 · 新北市 · 永和區', nameEn: 'Yonghe, New Taipei, Taiwan', country: 'TW', lat: 25.0079, lon: 121.5159, timezone: 'Asia/Taipei', aliases: ['234', '新北', '雙北', '台灣', '永和'] },
    { name: '台灣 · 新北市 · 板橋區', nameEn: 'Banqiao, New Taipei, Taiwan', country: 'TW', lat: 25.0114, lon: 121.4590, timezone: 'Asia/Taipei', aliases: ['220', '新北', '雙北', '台灣', '板橋', '板桥'] },
    { name: '台灣 · 新北市 · 新莊區', nameEn: 'Xinzhuang, New Taipei, Taiwan', country: 'TW', lat: 25.0359, lon: 121.4326, timezone: 'Asia/Taipei', aliases: ['242', '新北', '台灣', '新莊', '新庄'] },
    { name: '台灣 · 新北市 · 三重區', nameEn: 'Sanchong, New Taipei, Taiwan', country: 'TW', lat: 25.0615, lon: 121.4867, timezone: 'Asia/Taipei', aliases: ['241', '新北', '台灣', '三重'] },
    { name: '台灣 · 新北市 · 新店區', nameEn: 'Xindian, New Taipei, Taiwan', country: 'TW', lat: 24.9675, lon: 121.5417, timezone: 'Asia/Taipei', aliases: ['231', '新北', '台灣', '新店'] },
    { name: '台灣 · 新北市 · 土城區', nameEn: 'Tucheng, New Taipei, Taiwan', country: 'TW', lat: 24.9722, lon: 121.4434, timezone: 'Asia/Taipei', aliases: ['236', '新北', '台灣', '土城'] },
    { name: '台灣 · 新北市 · 蘆洲區', nameEn: 'Luzhou, New Taipei, Taiwan', country: 'TW', lat: 25.0849, lon: 121.4737, timezone: 'Asia/Taipei', aliases: ['247', '新北', '台灣', '蘆洲', '芦洲'] },
    { name: '台灣 · 新北市 · 汐止區', nameEn: 'Xizhi, New Taipei, Taiwan', country: 'TW', lat: 25.0630, lon: 121.6620, timezone: 'Asia/Taipei', aliases: ['221', '新北', '台灣', '汐止'] },
    { name: '台灣 · 新北市 · 樹林區', nameEn: 'Shulin, New Taipei, Taiwan', country: 'TW', lat: 24.9907, lon: 121.4205, timezone: 'Asia/Taipei', aliases: ['238', '新北', '台灣', '樹林', '树林'] },
    { name: '台灣 · 新北市 · 淡水區', nameEn: 'Tamsui, New Taipei, Taiwan', country: 'TW', lat: 25.1719, lon: 121.4433, timezone: 'Asia/Taipei', aliases: ['251', '新北', '台灣', '淡水'] },
    { name: '台灣 · 新北市 · 林口區', nameEn: 'Linkou, New Taipei, Taiwan', country: 'TW', lat: 25.0775, lon: 121.3916, timezone: 'Asia/Taipei', aliases: ['244', '新北', '台灣', '林口'] },
    { name: '台灣 · 新北市 · 三峽區', nameEn: 'Sanxia, New Taipei, Taiwan', country: 'TW', lat: 24.9344, lon: 121.3689, timezone: 'Asia/Taipei', aliases: ['237', '新北', '台灣', '三峽', '三峡'] },
    { name: '台灣 · 新北市 · 鶯歌區', nameEn: 'Yingge, New Taipei, Taiwan', country: 'TW', lat: 24.9554, lon: 121.3545, timezone: 'Asia/Taipei', aliases: ['239', '新北', '台灣', '鶯歌', '莺歌'] },
    { name: '台灣 · 新北市 · 五股區', nameEn: 'Wugu, New Taipei, Taiwan', country: 'TW', lat: 25.0828, lon: 121.4381, timezone: 'Asia/Taipei', aliases: ['248', '新北', '台灣', '五股'] },
    { name: '台灣 · 新北市 · 泰山區', nameEn: 'Taishan, New Taipei, Taiwan', country: 'TW', lat: 25.0588, lon: 121.4308, timezone: 'Asia/Taipei', aliases: ['243', '新北', '台灣', '泰山'] },
    { name: '台灣 · 新北市 · 瑞芳區', nameEn: 'Ruifang, New Taipei, Taiwan', country: 'TW', lat: 25.1091, lon: 121.8058, timezone: 'Asia/Taipei', aliases: ['224', '新北', '台灣', '九份', '瑞芳'] },
    { name: '台灣 · 新北市 · 三芝區', nameEn: 'Sanzhi, New Taipei, Taiwan', country: 'TW', lat: 25.2581, lon: 121.5008, timezone: 'Asia/Taipei', aliases: ['252', '新北', '台灣', '三芝'] },
    // 基隆市
    { name: '台灣 · 基隆市 · 仁愛區', nameEn: 'Keelung, Taiwan', country: 'TW', lat: 25.1283, lon: 121.7419, timezone: 'Asia/Taipei', aliases: ['200', '201', '202', '203', '204', '205', '206', '基隆', '台灣'] },
    // 桃園市
    { name: '台灣 · 桃園市 · 桃園區', nameEn: 'Taoyuan Dist., Taoyuan, Taiwan', country: 'TW', lat: 24.9937, lon: 121.3010, timezone: 'Asia/Taipei', aliases: ['330', '桃園', '桃园', '台灣', 'taiwan', 'taoyuan'] },
    { name: '台灣 · 桃園市 · 中壢區', nameEn: 'Zhongli, Taoyuan, Taiwan', country: 'TW', lat: 24.9537, lon: 121.2258, timezone: 'Asia/Taipei', aliases: ['320', '桃園', '中壢', '中坜', '青埔', '台灣'] },
    { name: '台灣 · 桃園市 · 平鎮區', nameEn: 'Pingzhen, Taoyuan, Taiwan', country: 'TW', lat: 24.9457, lon: 121.2183, timezone: 'Asia/Taipei', aliases: ['324', '桃園', '平鎮', '平镇', '台灣'] },
    { name: '台灣 · 桃園市 · 龜山區', nameEn: 'Guishan, Taoyuan, Taiwan', country: 'TW', lat: 24.9927, lon: 121.3380, timezone: 'Asia/Taipei', aliases: ['333', '桃園', '龜山', '龟山', '台灣'] },
    { name: '台灣 · 桃園市 · 八德區', nameEn: 'Bade, Taoyuan, Taiwan', country: 'TW', lat: 24.9285, lon: 121.2847, timezone: 'Asia/Taipei', aliases: ['334', '桃園', '八德', '台灣'] },
    { name: '台灣 · 桃園市 · 蘆竹區', nameEn: 'Luzhu, Taoyuan, Taiwan', country: 'TW', lat: 25.0454, lon: 121.2929, timezone: 'Asia/Taipei', aliases: ['338', '桃園', '南崁', '蘆竹', '芦竹', '台灣'] },
    { name: '台灣 · 桃園市 · 大溪區', nameEn: 'Daxi, Taoyuan, Taiwan', country: 'TW', lat: 24.8807, lon: 121.2869, timezone: 'Asia/Taipei', aliases: ['335', '桃園', '大溪', '台灣'] },
    // 新竹市 / 新竹縣 / 苗栗縣
    { name: '台灣 · 新竹市 · 東區', nameEn: 'Hsinchu City, Taiwan', country: 'TW', lat: 24.8039, lon: 120.9647, timezone: 'Asia/Taipei', aliases: ['300', '新竹', '新竹市', '台灣', 'hsinchu'] },
    { name: '台灣 · 新竹縣 · 竹北市', nameEn: 'Zhubei, Hsinchu, Taiwan', country: 'TW', lat: 24.8387, lon: 121.0177, timezone: 'Asia/Taipei', aliases: ['302', '新竹', '竹北', '台灣'] },
    { name: '台灣 · 苗栗縣 · 苗栗市', nameEn: 'Miaoli, Taiwan', country: 'TW', lat: 24.5602, lon: 120.8214, timezone: 'Asia/Taipei', aliases: ['360', '350', '351', '苗栗', '頭份', '竹南', '台灣'] },
    // 台中市
    { name: '台灣 · 台中市 · 西區', nameEn: 'West Dist., Taichung, Taiwan', country: 'TW', lat: 24.1422, lon: 120.6635, timezone: 'Asia/Taipei', aliases: ['403', '400', '台中', '臺中', '勤美', '草悟道', '台灣', 'taichung'] },
    { name: '台灣 · 台中市 · 西屯區', nameEn: 'Xitun, Taichung, Taiwan', country: 'TW', lat: 24.1631, lon: 120.6406, timezone: 'Asia/Taipei', aliases: ['407', '台中', '逢甲', '七期', '西屯', '台灣'] },
    { name: '台灣 · 台中市 · 北屯區', nameEn: 'Beitun, Taichung, Taiwan', country: 'TW', lat: 24.1823, lon: 120.6860, timezone: 'Asia/Taipei', aliases: ['406', '台中', '北屯', '台灣'] },
    { name: '台灣 · 台中市 · 南屯區', nameEn: 'Nantun, Taichung, Taiwan', country: 'TW', lat: 24.1380, lon: 120.6401, timezone: 'Asia/Taipei', aliases: ['408', '台中', '南屯', '台灣'] },
    { name: '台灣 · 台中市 · 北區', nameEn: 'North Dist., Taichung, Taiwan', country: 'TW', lat: 24.1578, lon: 120.6818, timezone: 'Asia/Taipei', aliases: ['404', '台中', '一中街', '台灣'] },
    { name: '台灣 · 台中市 · 大里區', nameEn: 'Dali, Taichung, Taiwan', country: 'TW', lat: 24.0992, lon: 120.6775, timezone: 'Asia/Taipei', aliases: ['412', '台中', '大里', '台灣'] },
    { name: '台灣 · 台中市 · 太平區', nameEn: 'Taiping, Taichung, Taiwan', country: 'TW', lat: 24.1264, lon: 120.7185, timezone: 'Asia/Taipei', aliases: ['411', '台中', '太平', '台灣'] },
    { name: '台灣 · 台中市 · 豐原區', nameEn: 'Fengyuan, Taichung, Taiwan', country: 'TW', lat: 24.2521, lon: 120.7222, timezone: 'Asia/Taipei', aliases: ['420', '台中', '豐原', '丰原', '台灣'] },
    { name: '台灣 · 台中市 · 沙鹿區', nameEn: 'Shalu, Taichung, Taiwan', country: 'TW', lat: 24.2332, lon: 120.5656, timezone: 'Asia/Taipei', aliases: ['433', '台中', '沙鹿', '台灣'] },
    // 彰化 / 南投 / 雲林 / 嘉義
    { name: '台灣 · 彰化縣 · 彰化市', nameEn: 'Changhua, Taiwan', country: 'TW', lat: 24.0815, lon: 120.5387, timezone: 'Asia/Taipei', aliases: ['500', '510', '彰化', '員林', '员林', '台灣'] },
    { name: '台灣 · 彰化縣 · 鹿港鎮', nameEn: 'Lukang, Changhua, Taiwan', country: 'TW', lat: 24.0566, lon: 120.4354, timezone: 'Asia/Taipei', aliases: ['505', '彰化', '鹿港', '台灣'] },
    { name: '台灣 · 南投縣 · 南投市', nameEn: 'Nantou, Taiwan', country: 'TW', lat: 23.9157, lon: 120.6869, timezone: 'Asia/Taipei', aliases: ['540', '542', '545', '南投', '草屯', '埔里', '日月潭', '台灣'] },
    { name: '台灣 · 雲林縣 · 斗六市', nameEn: 'Douliu, Yunlin, Taiwan', country: 'TW', lat: 23.7094, lon: 120.5432, timezone: 'Asia/Taipei', aliases: ['640', '632', '雲林', '云林', '斗六', '虎尾', '台灣'] },
    { name: '台灣 · 嘉義市 · 東區', nameEn: 'Chiayi City, Taiwan', country: 'TW', lat: 23.4801, lon: 120.4491, timezone: 'Asia/Taipei', aliases: ['600', '嘉義', '嘉义', '台灣'] },
    // 台南市
    { name: '台灣 · 台南市 · 中西區', nameEn: 'West Central, Tainan, Taiwan', country: 'TW', lat: 22.9917, lon: 120.1973, timezone: 'Asia/Taipei', aliases: ['700', '台南', '臺南', '中西區', '台灣', 'tainan'] },
    { name: '台灣 · 台南市 · 東區', nameEn: 'East Dist., Tainan, Taiwan', country: 'TW', lat: 22.9803, lon: 120.2255, timezone: 'Asia/Taipei', aliases: ['701', '台南', '臺南', '台灣'] },
    { name: '台灣 · 台南市 · 安平區', nameEn: 'Anping, Tainan, Taiwan', country: 'TW', lat: 22.9990, lon: 120.1647, timezone: 'Asia/Taipei', aliases: ['708', '台南', '安平', '台灣'] },
    { name: '台灣 · 台南市 · 永康區', nameEn: 'Yongkang, Tainan, Taiwan', country: 'TW', lat: 23.0260, lon: 120.2571, timezone: 'Asia/Taipei', aliases: ['710', '台南', '永康', '台灣'] },
    { name: '台灣 · 台南市 · 安南區', nameEn: 'Annan, Tainan, Taiwan', country: 'TW', lat: 23.0472, lon: 120.1846, timezone: 'Asia/Taipei', aliases: ['709', '台南', '安南', '台灣'] },
    // 高雄市
    { name: '台灣 · 高雄市 · 鼓山區', nameEn: 'Gushan, Kaohsiung, Taiwan', country: 'TW', lat: 22.6566, lon: 120.2816, timezone: 'Asia/Taipei', aliases: ['804', '高雄', '美術館', '鼓山', '台灣', 'kaohsiung'] },
    { name: '台灣 · 高雄市 · 左營區', nameEn: 'Zuoying, Kaohsiung, Taiwan', country: 'TW', lat: 22.6889, lon: 120.2949, timezone: 'Asia/Taipei', aliases: ['813', '高雄', '巨蛋', '左營', '左营', '台灣'] },
    { name: '台灣 · 高雄市 · 三民區', nameEn: 'Sanmin, Kaohsiung, Taiwan', country: 'TW', lat: 22.6462, lon: 120.3121, timezone: 'Asia/Taipei', aliases: ['807', '高雄', '三民', '台灣'] },
    { name: '台灣 · 高雄市 · 苓雅區', nameEn: 'Lingya, Kaohsiung, Taiwan', country: 'TW', lat: 22.6219, lon: 120.3126, timezone: 'Asia/Taipei', aliases: ['802', '高雄', '苓雅', '台灣'] },
    { name: '台灣 · 高雄市 · 鳳山區', nameEn: 'Fengshan, Kaohsiung, Taiwan', country: 'TW', lat: 22.6272, lon: 120.3574, timezone: 'Asia/Taipei', aliases: ['830', '高雄', '鳳山', '凤山', '台灣'] },
    { name: '台灣 · 高雄市 · 前鎮區', nameEn: 'Qianzhen, Kaohsiung, Taiwan', country: 'TW', lat: 22.5880, lon: 120.3155, timezone: 'Asia/Taipei', aliases: ['806', '高雄', '前鎮', '前镇', '台灣'] },
    { name: '台灣 · 高雄市 · 新興區', nameEn: 'Xinxing, Kaohsiung, Taiwan', country: 'TW', lat: 22.6285, lon: 120.3065, timezone: 'Asia/Taipei', aliases: ['800', '801', '803', '高雄', '新興', '鹽埕', '駁二', '台灣'] },
    // 屏東 / 宜蘭 / 花蓮 / 台東 / 離島
    { name: '台灣 · 屏東縣 · 屏東市', nameEn: 'Pingtung, Taiwan', country: 'TW', lat: 22.6761, lon: 120.4941, timezone: 'Asia/Taipei', aliases: ['900', '946', '屏東', '屏东', '恆春', '墾丁', '台灣'] },
    { name: '台灣 · 宜蘭縣 · 宜蘭市', nameEn: 'Yilan, Taiwan', country: 'TW', lat: 24.7570, lon: 121.7530, timezone: 'Asia/Taipei', aliases: ['260', '262', '265', '宜蘭', '羅東', '礁溪', '台灣'] },
    { name: '台灣 · 花蓮縣 · 花蓮市', nameEn: 'Hualien, Taiwan', country: 'TW', lat: 23.9872, lon: 121.6016, timezone: 'Asia/Taipei', aliases: ['970', '花蓮', '花莲', '台灣'] },
    { name: '台灣 · 台東縣 · 台東市', nameEn: 'Taitung, Taiwan', country: 'TW', lat: 22.7583, lon: 121.1444, timezone: 'Asia/Taipei', aliases: ['950', '台東', '臺東', '台东', '池上', '台灣'] },
    { name: '台灣 · 澎湖縣 · 馬公市', nameEn: 'Magong, Penghu, Taiwan', country: 'TW', lat: 23.5696, lon: 119.5794, timezone: 'Asia/Taipei', aliases: ['880', '澎湖', '馬公', '台灣'] },
    { name: '台灣 · 金門縣 · 金城鎮', nameEn: 'Jincheng, Kinmen, Taiwan', country: 'TW', lat: 24.4321, lon: 118.3171, timezone: 'Asia/Taipei', aliases: ['893', '890', '金門', '金门', '台灣'] },
    { name: '台灣 · 連江縣 · 南竿鄉', nameEn: 'Matsu, Lienchiang, Taiwan', country: 'TW', lat: 26.1561, lon: 119.9367, timezone: 'Asia/Taipei', aliases: ['209', '馬祖', '马祖', '連江', '连江', '台灣'] }
  ];

  function formatCleanPlaceLabel(r, lang) {
    const parts = [];
    const countryName = r.country || r.country_code || '';
    if (countryName) parts.push(countryName);
    if (r.admin1 && r.admin1 !== r.name) parts.push(r.admin1);
    if (r.admin2 && r.admin2 !== r.admin1 && r.admin2 !== r.name) parts.push(r.admin2);
    if (r.name) parts.push(r.name);
    const joined = parts.filter(Boolean).join(' · ') || r.name || '';
    return sanitizePlaceName(joined);
  }

  async function searchWeatherCities(query, lang) {
    const q = (query || '').trim();
    if (!q) {
      return QUICK_CITIES.slice(0, 8).map((c) => ({
        name: sanitizePlaceName(c.name),
        nameEn: c.nameEn,
        country: c.country,
        lat: c.lat,
        lon: c.lon,
        timezone: c.timezone || 'auto'
      }));
    }

    const qSanitized = sanitizePlaceName(q);
    const qLower = q.toLowerCase();
    const qSanLower = qSanitized.toLowerCase();

    const twHits = TW_LOCATIONS_INDEX.filter((c) => {
      if (c.name.toLowerCase().includes(qLower) || c.name.toLowerCase().includes(qSanLower)) return true;
      if (c.nameEn.toLowerCase().includes(qLower)) return true;
      return (c.aliases || []).some((a) => {
        const al = a.toLowerCase();
        return al.includes(qLower) || qLower.includes(al) || al.includes(qSanLower);
      });
    }).map((c) => ({
      name: sanitizePlaceName(c.name),
      nameEn: c.nameEn,
      country: c.country,
      lat: c.lat,
      lon: c.lon,
      timezone: c.timezone
    }));

    const quickHits = QUICK_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(qLower) ||
        c.name.toLowerCase().includes(qSanLower) ||
        c.nameEn.toLowerCase().includes(qLower)
    ).map((c) => ({
      name: sanitizePlaceName(c.name),
      nameEn: c.nameEn,
      country: c.country,
      lat: c.lat,
      lon: c.lon,
      timezone: c.timezone || 'auto'
    }));

    const localHits = [...twHits];
    quickHits.forEach((qh) => {
      const dup = localHits.some((lh) => Math.abs(lh.lat - qh.lat) < 0.03 && Math.abs(lh.lon - qh.lon) < 0.03);
      if (!dup) localHits.push(qh);
    });

    // If query is strictly a Taiwan postal code or pure "台灣"/"臺灣", return localHits immediately without confusing remote geocoder
    if (/^(台灣|臺灣|taiwan|tw|\d{3,5})$/i.test(q) && localHits.length) {
      return localHits.slice(0, 12);
    }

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
          shortName: sanitizePlaceName(r.name || cleanLabel),
          country: r.country_code || '',
          countryName: sanitizePlaceName(r.country || ''),
          admin1: sanitizePlaceName(r.admin1 || ''),
          lat: r.latitude,
          lon: r.longitude,
          timezone: r.timezone || 'auto'
        };
      });
      // Prioritize exact/local Taiwan hits first, then deduplicated remote results
      const merged = [...localHits.slice(0, 6)];
      remoteHits.forEach((rh) => {
        const dup = merged.some(
          (m) => Math.abs(m.lat - rh.lat) < 0.04 && Math.abs(m.lon - rh.lon) < 0.04
        );
        if (!dup) merged.push(rh);
      });
      return merged.slice(0, 12);
    } catch (_err) {
      return localHits.slice(0, 12);
    }
  }

  global.KODO_CONFIG = KODO_CONFIG;
  global.THEMES = THEMES;
  global.SITE_FONTS = SITE_FONTS;
  global.POST_VISUAL_EFFECTS = POST_VISUAL_EFFECTS;
  global.POST_FX_TEXTURES = POST_FX_TEXTURES;
  global.LUXURY_TEXTURES = LUXURY_TEXTURES;
  global.LUXURY_COLORS = LUXURY_COLORS;
  global.POPULAR_REGION_SHORTCUTS = POPULAR_REGION_SHORTCUTS;
  global.COUNTRIES_52 = COUNTRIES_52;
  global.QUICK_CITIES = QUICK_CITIES;
  global.TW_LOCATIONS_INDEX = TW_LOCATIONS_INDEX;
  global.sanitizePlaceName = sanitizePlaceName;
  global.mapWmoWeather = mapWmoWeather;
  global.getScentWeatherTip = getScentWeatherTip;
  global.fetchWeeklyWeather = fetchWeeklyWeather;
  global.searchWeatherCities = searchWeatherCities;
})(window);
