/* ==========================================================================
   Kodo Scent Forum（香道氣味論壇）— Core Configuration, 52 Countries, Open-Meteo API & Batch Decoder
   ========================================================================== */

(function (global) {
  'use strict';

  const SILLAGE_CONFIG = {
    appName: 'Kodo Scent Forum',
    appSubtitle: '香道氣味論壇',
    brandPhilosophy: '源自香道『聽香』精神——在冷調靜謐中記錄每一支香水的年份與靈魂。',
    officialHandle: '@kodo_forum',
    officialDisplayName: 'Kodo Scent Forum 官方',
    reservedHandles: ['kodo', 'kodoscent', 'kodo_forum', 'admin', 'official'],
    version: '1.0.0',
    SUPABASE_URL: 'https://ivzpmiqivdqrgplmcioe.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_rUTU3qPEcPaW6f3loShXXw_zQ7MMW-6',
    defaultLang: 'zh-TW',
    defaultTheme: 'darkroom',
    defaultCity: {
      name: '新北市中和區',
      nameEn: 'Zhonghe, New Taipei',
      country: 'TW',
      lat: 24.9994,
      lon: 121.4988,
      timezone: 'Asia/Taipei'
    },
    limits: {
      freeBatchPerMonth: 5,
      adBatchBonus: 3,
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
          'zh-TW': '批號 5 次/月 · 黑白預設主題 · 含廣告位',
          'zh-CN': '批号 5 次/月 · 黑白默认主题 · 含广告位',
          en: '5 batch lookups/mo · B&W themes · Ads',
          ja: 'バッチ照会 月5回・モノクロテーマ・広告あり'
        },
        batchLimit: 5,
        proThemes: false,
        proEffects: false,
        customBg: false,
        archiveUnlockFree: false,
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
          'zh-TW': '全站去廣告 · 批號無限查詢',
          'zh-CN': '全站去广告 · 批号无限查询',
          en: 'Ad-free · Unlimited batch lookups',
          ja: '全ページ広告なし・バッチ照会無制限'
        },
        batchLimit: Infinity,
        proThemes: false,
        proEffects: false,
        customBg: false,
        archiveUnlockFree: true,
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
          'zh-TW': '去廣告 · 6 款沙龍主題＋自訂調色 · 奢華紋路與貼文特效 · 批號無限查詢',
          'zh-CN': '去广告 · 6 款沙龙主题＋自订调色 · 奢华纹路与帖子特效 · 批号无限查询',
          en: 'Ad-free · 6 Salon Themes + Custom Palette · Luxury Card FX · Unlimited Batch',
          ja: '広告なし・6種サロンテーマ＋カスタム配色・豪華カードFX・バッチ無制限'
        },
        batchLimit: Infinity,
        proThemes: true,
        proEffects: true,
        customBg: true,
        archiveUnlockFree: true,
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
      id: 'aged-oud',
      tier: 'pro',
      mode: 'dark',
      swatch: ['#0B0908', '#1A1411', '#E8DFD5'],
      name: { 'zh-TW': '沉水烏木 (Aged Oud)', 'zh-CN': '沉水乌木 (Aged Oud)', en: 'Aged Oud', ja: '沈香ウード (Aged Oud)' },
      desc: { 'zh-TW': '深焙黑褐底 · 暖琥珀微光字與暖金髮絲細邊', 'zh-CN': '深焙黑褐底 · 暖琥珀微光字与暖金发丝细边', en: 'Roasted ebony · Warm amber glow & gold hairline', ja: '深焙黒檀ベース・琥珀の微光＆金極細縁' },
      vars: {
        '--bg': '#0B0908',
        '--surface': '#14100D',
        '--surface-2': '#1D1713',
        '--surface-elevated': '#261E19',
        '--border': 'rgba(216,180,126,0.16)',
        '--border-strong': 'rgba(216,180,126,0.32)',
        '--text': '#E8DFD5',
        '--text-soft': '#C9BCAE',
        '--muted': '#8E7F71',
        '--accent': '#D6B27C',
        '--accent-ink': '#120D0A',
        '--accent-soft': 'rgba(214,178,124,0.14)',
        '--nav-bg': 'rgba(11,9,8,0.90)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#151917',
        '--privacy-surface': '#1C221F',
        '--privacy-border': 'rgba(154,169,157,0.24)',
        '--privacy-text': '#CBD5CD',
        '--privacy-muted': '#8A988D'
      }
    },
    {
      id: 'arashiyama-hinoki',
      tier: 'pro',
      mode: 'dark',
      swatch: ['#0A0E0C', '#141D18', '#D4DFD9'],
      name: { 'zh-TW': '嵐山冷杉 (Arashiyama Hinoki)', 'zh-CN': '岚山冷杉 (Arashiyama Hinoki)', en: 'Arashiyama Hinoki', ja: '嵐山檜 (Arashiyama Hinoki)' },
      desc: { 'zh-TW': '幽暗墨綠灰 · 灰綠銀字與磨砂霧面層次', 'zh-CN': '幽暗墨绿灰 · 灰绿银字与磨砂雾面层次', en: 'Shadowed moss-slate · Frosted hinoki matte', ja: '幽玄の墨緑灰・霧がかった檜の質感' },
      vars: {
        '--bg': '#0A0E0C',
        '--surface': 'rgba(18,26,22,0.86)',
        '--surface-2': 'rgba(25,36,31,0.88)',
        '--surface-elevated': '#213029',
        '--border': 'rgba(186,208,196,0.13)',
        '--border-strong': 'rgba(186,208,196,0.26)',
        '--text': '#D4DFD9',
        '--text-soft': '#B2C3BA',
        '--muted': '#768B80',
        '--accent': '#BDD0C6',
        '--accent-ink': '#0A0F0C',
        '--accent-soft': 'rgba(189,208,198,0.13)',
        '--nav-bg': 'rgba(10,14,12,0.88)',
        '--card-backdrop': 'blur(12px)',
        '--privacy-bg': '#121B18',
        '--privacy-surface': '#192521',
        '--privacy-border': 'rgba(148,180,166,0.24)',
        '--privacy-text': '#C8DDD4',
        '--privacy-muted': '#819E92'
      }
    },
    {
      id: 'kyoto-incense',
      tier: 'pro',
      mode: 'dark',
      swatch: ['#0D0D0F', '#1B1B20', '#EAEAEA'],
      name: { 'zh-TW': '焚香墨跡 (Kyoto Incense)', 'zh-CN': '焚香墨迹 (Kyoto Incense)', en: 'Kyoto Incense', ja: '京薫墨 (Kyoto Incense)' },
      desc: { 'zh-TW': '炭灰黑底 · 銀灰宣紙白與灰燼銀低調點綴', 'zh-CN': '炭灰黑底 · 银灰宣纸白与灰烬银低调点缀', en: 'Charcoal sumi · Rice-paper white & ash silver', ja: '炭灰墨ベース・和紙白と灰銀の静謐' },
      vars: {
        '--bg': '#0D0D0F',
        '--surface': '#151519',
        '--surface-2': '#1E1E23',
        '--surface-elevated': '#27272E',
        '--border': 'rgba(208,210,218,0.12)',
        '--border-strong': 'rgba(208,210,218,0.24)',
        '--text': '#EAEAEA',
        '--text-soft': '#C4C5CA',
        '--muted': '#82848E',
        '--accent': '#C7C9D1',
        '--accent-ink': '#0D0D0F',
        '--accent-soft': 'rgba(199,201,209,0.12)',
        '--nav-bg': 'rgba(13,13,15,0.90)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#151A1A',
        '--privacy-surface': '#1C2323',
        '--privacy-border': 'rgba(154,173,170,0.22)',
        '--privacy-text': '#CBD6D4',
        '--privacy-muted': '#889B98'
      }
    },
    {
      id: 'glacier-white-tea',
      tier: 'pro',
      mode: 'light',
      swatch: ['#F2F4F7', '#FFFFFF', '#181B20'],
      name: { 'zh-TW': '冰川白茶 (Glacier White Tea)', 'zh-CN': '冰川白茶 (Glacier White Tea)', en: 'Glacier White Tea', ja: '氷河白茶 (Glacier White Tea)' },
      desc: { 'zh-TW': '高冷極光淺色系 · 霧銀白底與白瓷瓶身質感', 'zh-CN': '高冷极光浅色系 · 雾银白底与白瓷瓶身质感', en: 'Aurora porcelain light · Silver-mist & iron gray', ja: '極光ライト系・白磁ボトルの静謐さ' },
      vars: {
        '--bg': '#F2F4F7',
        '--surface': '#FFFFFF',
        '--surface-2': '#E8ECF2',
        '--surface-elevated': '#DFE5EE',
        '--border': 'rgba(24,27,32,0.10)',
        '--border-strong': 'rgba(24,27,32,0.20)',
        '--text': '#181B20',
        '--text-soft': '#38404B',
        '--muted': '#6B7482',
        '--accent': '#1F2630',
        '--accent-ink': '#F5F7FA',
        '--accent-soft': 'rgba(31,38,48,0.08)',
        '--nav-bg': 'rgba(242,244,247,0.90)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#E3EBE8',
        '--privacy-surface': '#ECF2F0',
        '--privacy-border': 'rgba(78,105,98,0.22)',
        '--privacy-text': '#253530',
        '--privacy-muted': '#556D66'
      }
    },
    {
      id: 'smoked-iris',
      tier: 'pro',
      mode: 'dark',
      swatch: ['#0E0C12', '#1C1826', '#DFDCE8'],
      name: { 'zh-TW': '煙燻鳶尾 (Smoked Iris)', 'zh-CN': '烟熏鸢尾 (Smoked Iris)', en: 'Smoked Iris', ja: '燻製アイリス (Smoked Iris)' },
      desc: { 'zh-TW': '暮光紫灰底 · 霧面丁香銀與細緻絲絨層次', 'zh-CN': '暮光紫灰底 · 雾面丁香银与细致丝绒层次', en: 'Twilight plum-gray · Matte lilac silver velvet', ja: '黄昏の紫灰・マットなライラック銀ベルベット' },
      vars: {
        '--bg': '#0E0C12',
        '--surface': '#16131E',
        '--surface-2': '#201B2B',
        '--surface-elevated': '#2A2338',
        '--border': 'rgba(202,192,228,0.14)',
        '--border-strong': 'rgba(202,192,228,0.28)',
        '--text': '#DFDCE8',
        '--text-soft': '#C0BAD1',
        '--muted': '#87809B',
        '--accent': '#CAC2E0',
        '--accent-ink': '#110E17',
        '--accent-soft': 'rgba(202,194,224,0.14)',
        '--nav-bg': 'rgba(14,12,18,0.90)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#161B1D',
        '--privacy-surface': '#1E2528',
        '--privacy-border': 'rgba(149,172,174,0.23)',
        '--privacy-text': '#C9D6D8',
        '--privacy-muted': '#879B9E'
      }
    },
    {
      id: 'cognac-amber',
      tier: 'pro',
      mode: 'dark',
      swatch: ['#100B09', '#211612', '#ECD9C6'],
      name: { 'zh-TW': '琥珀白蘭地 (Cognac Amber)', 'zh-CN': '琥珀白兰地 (Cognac Amber)', en: 'Cognac Amber', ja: 'コニャック・アンバー' },
      desc: { 'zh-TW': '深紅木棕黑 · 溫潤香檳金與微醺木桶質感', 'zh-CN': '深红木棕黑 · 温润香槟金与微醺木桶质感', en: 'Deep mahogany · Warm champagne gold sheen', ja: '深紅マホガニー・芳醇シャンパンゴールド' },
      vars: {
        '--bg': '#100B09',
        '--surface': '#1A120F',
        '--surface-2': '#251A15',
        '--surface-elevated': '#30221C',
        '--border': 'rgba(232,192,150,0.15)',
        '--border-strong': 'rgba(232,192,150,0.30)',
        '--text': '#ECD9C6',
        '--text-soft': '#D0B9A4',
        '--muted': '#967F6D',
        '--accent': '#E0B992',
        '--accent-ink': '#160E0A',
        '--accent-soft': 'rgba(224,185,146,0.14)',
        '--nav-bg': 'rgba(16,11,9,0.90)',
        '--card-backdrop': 'none',
        '--privacy-bg': '#171B19',
        '--privacy-surface': '#202623',
        '--privacy-border': 'rgba(154,171,161,0.23)',
        '--privacy-text': '#CDD8D1',
        '--privacy-muted': '#8B9C92'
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

  async function searchWeatherCities(query, lang) {
    const q = (query || '').trim();
    if (!q) return QUICK_CITIES.slice(0, 8);

    const localHits = QUICK_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q.toLowerCase()) ||
        c.nameEn.toLowerCase().includes(q.toLowerCase())
    );

    try {
      const apiLang = lang === 'en' ? 'en' : lang === 'ja' ? 'ja' : 'zh';
      const url =
        'https://geocoding-api.open-meteo.com/v1/search?name=' +
        encodeURIComponent(q) +
        '&count=6&language=' +
        apiLang +
        '&format=json';
      const res = await fetch(url);
      if (!res.ok) throw new Error('Geocoding HTTP ' + res.status);
      const data = await res.json();
      const remoteHits = (data.results || []).map((r) => ({
        name: r.admin1 && r.admin1 !== r.name ? `${r.name} · ${r.admin1}` : r.name,
        nameEn: r.country ? `${r.name}, ${r.country}` : r.name,
        country: r.country_code || '',
        lat: r.latitude,
        lon: r.longitude,
        timezone: r.timezone || 'auto'
      }));
      const merged = [...localHits];
      remoteHits.forEach((rh) => {
        const dup = merged.some(
          (m) => Math.abs(m.lat - rh.lat) < 0.05 && Math.abs(m.lon - rh.lon) < 0.05
        );
        if (!dup) merged.push(rh);
      });
      return merged.slice(0, 7);
    } catch (_err) {
      return localHits;
    }
  }

  /* --------------------------------------------------------------------------
     3-Level Default Location Hierarchy (Country → City → District)
     Used by Settings "預設常用地點" & Private Scent Calendar Open-Meteo linkage
     -------------------------------------------------------------------------- */
  const LOCATION_HIERARCHY = [
    {
      code: 'TW',
      name: { 'zh-TW': '台灣', 'zh-CN': '台湾', en: 'Taiwan', ja: '台湾' },
      cities: [
        {
          id: 'tw-ntpc',
          name: { 'zh-TW': '新北市', 'zh-CN': '新北市', en: 'New Taipei', ja: '新北市' },
          lat: 25.012, lon: 121.4657,
          districts: [
            { id: 'zhonghe', name: { 'zh-TW': '中和區', 'zh-CN': '中和区', en: 'Zhonghe Dist.', ja: '中和区' }, lat: 24.9994, lon: 121.4988 },
            { id: 'yonghe', name: { 'zh-TW': '永和區', 'zh-CN': '永和区', en: 'Yonghe Dist.', ja: '永和区' }, lat: 25.0079, lon: 121.5159 },
            { id: 'banqiao', name: { 'zh-TW': '板橋區', 'zh-CN': '板桥区', en: 'Banqiao Dist.', ja: '板橋区' }, lat: 25.0119, lon: 121.4628 },
            { id: 'xindian', name: { 'zh-TW': '新店區', 'zh-CN': '新店区', en: 'Xindian Dist.', ja: '新店区' }, lat: 24.9675, lon: 121.5417 },
            { id: 'sanchong', name: { 'zh-TW': '三重區', 'zh-CN': '三重区', en: 'Sanchong Dist.', ja: '三重区' }, lat: 25.0615, lon: 121.4881 },
            { id: 'tamsui', name: { 'zh-TW': '淡水區', 'zh-CN': '淡水区', en: 'Tamsui Dist.', ja: '淡水区' }, lat: 25.1719, lon: 121.4434 },
            { id: 'linkou', name: { 'zh-TW': '林口區', 'zh-CN': '林口区', en: 'Linkou Dist.', ja: '林口区' }, lat: 25.0775, lon: 121.3916 }
          ]
        },
        {
          id: 'tw-tpe',
          name: { 'zh-TW': '台北市', 'zh-CN': '台北市', en: 'Taipei', ja: '台北市' },
          lat: 25.033, lon: 121.5654,
          districts: [
            { id: 'daan', name: { 'zh-TW': '大安區', 'zh-CN': '大安区', en: 'Da’an Dist.', ja: '大安区' }, lat: 25.0267, lon: 121.5435 },
            { id: 'xinyi', name: { 'zh-TW': '信義區', 'zh-CN': '信义区', en: 'Xinyi Dist.', ja: '信義区' }, lat: 25.033, lon: 121.5654 },
            { id: 'zhongshan', name: { 'zh-TW': '中山區', 'zh-CN': '中山区', en: 'Zhongshan Dist.', ja: '中山区' }, lat: 25.0644, lon: 121.5335 },
            { id: 'songshan', name: { 'zh-TW': '松山區', 'zh-CN': '松山区', en: 'Songshan Dist.', ja: '松山区' }, lat: 25.0497, lon: 121.5772 },
            { id: 'neihu', name: { 'zh-TW': '內湖區', 'zh-CN': '内湖区', en: 'Neihu Dist.', ja: '内湖区' }, lat: 25.0697, lon: 121.5889 },
            { id: 'shilin', name: { 'zh-TW': '士林區', 'zh-CN': '士林区', en: 'Shilin Dist.', ja: '士林区' }, lat: 25.0928, lon: 121.5246 }
          ]
        },
        {
          id: 'tw-txg',
          name: { 'zh-TW': '台中市', 'zh-CN': '台中市', en: 'Taichung', ja: '台中市' },
          lat: 24.1477, lon: 120.6736,
          districts: [
            { id: 'xitun', name: { 'zh-TW': '西屯區', 'zh-CN': '西屯区', en: 'Xitun Dist.', ja: '西屯区' }, lat: 24.1631, lon: 120.6406 },
            { id: 'west', name: { 'zh-TW': '西區', 'zh-CN': '西区', en: 'West Dist.', ja: '西区' }, lat: 24.1449, lon: 120.6656 },
            { id: 'nantun', name: { 'zh-TW': '南屯區', 'zh-CN': '南屯区', en: 'Nantun Dist.', ja: '南屯区' }, lat: 24.1381, lon: 120.6416 }
          ]
        },
        {
          id: 'tw-khh',
          name: { 'zh-TW': '高雄市', 'zh-CN': '高雄市', en: 'Kaohsiung', ja: '高雄市' },
          lat: 22.6273, lon: 120.3014,
          districts: [
            { id: 'gushan', name: { 'zh-TW': '鼓山區', 'zh-CN': '鼓山区', en: 'Gushan Dist.', ja: '鼓山区' }, lat: 22.6552, lon: 120.2817 },
            { id: 'zuoying', name: { 'zh-TW': '左營區', 'zh-CN': '左营区', en: 'Zuoying Dist.', ja: '左営区' }, lat: 22.6889, lon: 120.2952 },
            { id: 'lingya', name: { 'zh-TW': '苓雅區', 'zh-CN': '苓雅区', en: 'Lingya Dist.', ja: '苓雅区' }, lat: 22.6215, lon: 120.3125 }
          ]
        },
        {
          id: 'tw-tnn',
          name: { 'zh-TW': '台南市', 'zh-CN': '台南市', en: 'Tainan', ja: '台南市' },
          lat: 22.9999, lon: 120.2269,
          districts: [
            { id: 'west-central', name: { 'zh-TW': '中西區', 'zh-CN': '中西区', en: 'West Central Dist.', ja: '中西区' }, lat: 22.9935, lon: 120.1973 },
            { id: 'east', name: { 'zh-TW': '東區', 'zh-CN': '东区', en: 'East Dist.', ja: '東区' }, lat: 22.9873, lon: 120.2254 }
          ]
        }
      ]
    },
    {
      code: 'CN',
      name: { 'zh-TW': '中國', 'zh-CN': '中国', en: 'China', ja: '中国' },
      cities: [
        {
          id: 'cn-sh',
          name: { 'zh-TW': '上海市', 'zh-CN': '上海市', en: 'Shanghai', ja: '上海市' },
          lat: 31.2304, lon: 121.4737,
          districts: [
            { id: 'jingan', name: { 'zh-TW': '靜安區', 'zh-CN': '静安区', en: 'Jing’an Dist.', ja: '静安区' }, lat: 31.229, lon: 121.4474 },
            { id: 'huangpu', name: { 'zh-TW': '黃浦區', 'zh-CN': '黄浦区', en: 'Huangpu Dist.', ja: '黄浦区' }, lat: 31.2317, lon: 121.4844 },
            { id: 'xuhui', name: { 'zh-TW': '徐匯區', 'zh-CN': '徐汇区', en: 'Xuhui Dist.', ja: '徐匯区' }, lat: 31.1883, lon: 121.4365 },
            { id: 'pudong', name: { 'zh-TW': '浦東新區', 'zh-CN': '浦东新区', en: 'Pudong', ja: '浦東新区' }, lat: 31.2215, lon: 121.5444 }
          ]
        },
        {
          id: 'cn-bj',
          name: { 'zh-TW': '北京市', 'zh-CN': '北京市', en: 'Beijing', ja: '北京市' },
          lat: 39.9042, lon: 116.4074,
          districts: [
            { id: 'chaoyang', name: { 'zh-TW': '朝陽區', 'zh-CN': '朝阳区', en: 'Chaoyang Dist.', ja: '朝陽区' }, lat: 39.9215, lon: 116.4431 },
            { id: 'dongcheng', name: { 'zh-TW': '東城區', 'zh-CN': '东城区', en: 'Dongcheng Dist.', ja: '東城区' }, lat: 39.9284, lon: 116.4164 },
            { id: 'haidian', name: { 'zh-TW': '海淀區', 'zh-CN': '海淀区', en: 'Haidian Dist.', ja: '海淀区' }, lat: 39.9599, lon: 116.298 }
          ]
        },
        {
          id: 'cn-sz',
          name: { 'zh-TW': '深圳市', 'zh-CN': '深圳市', en: 'Shenzhen', ja: '深圳市' },
          lat: 22.5431, lon: 114.0579,
          districts: [
            { id: 'nanshan', name: { 'zh-TW': '南山區', 'zh-CN': '南山区', en: 'Nanshan Dist.', ja: '南山区' }, lat: 22.5333, lon: 113.9304 },
            { id: 'futian', name: { 'zh-TW': '福田區', 'zh-CN': '福田区', en: 'Futian Dist.', ja: '福田区' }, lat: 22.5415, lon: 114.055 }
          ]
        }
      ]
    },
    {
      code: 'JP',
      name: { 'zh-TW': '日本', 'zh-CN': '日本', en: 'Japan', ja: '日本' },
      cities: [
        {
          id: 'jp-tyo',
          name: { 'zh-TW': '東京都', 'zh-CN': '东京都', en: 'Tokyo', ja: '東京都' },
          lat: 35.6762, lon: 139.6503,
          districts: [
            { id: 'shinjuku', name: { 'zh-TW': '新宿區', 'zh-CN': '新宿区', en: 'Shinjuku', ja: '新宿区' }, lat: 35.6938, lon: 139.7034 },
            { id: 'shibuya', name: { 'zh-TW': '澀谷區', 'zh-CN': '涩谷区', en: 'Shibuya', ja: '渋谷区' }, lat: 35.6619, lon: 139.7041 },
            { id: 'minato', name: { 'zh-TW': '港區（表參道／青山）', 'zh-CN': '港区（表参道／青山）', en: 'Minato (Aoyama)', ja: '港区' }, lat: 35.6581, lon: 139.7514 },
            { id: 'chuo', name: { 'zh-TW': '中央區（銀座）', 'zh-CN': '中央区（银座）', en: 'Chuo (Ginza)', ja: '中央区（銀座）' }, lat: 35.6719, lon: 139.7661 }
          ]
        },
        {
          id: 'jp-kyo',
          name: { 'zh-TW': '京都府', 'zh-CN': '京都府', en: 'Kyoto', ja: '京都府' },
          lat: 35.0116, lon: 135.7681,
          districts: [
            { id: 'nakagyo', name: { 'zh-TW': '中京區', 'zh-CN': '中京区', en: 'Nakagyo', ja: '中京区' }, lat: 35.0116, lon: 135.7514 },
            { id: 'arashiyama', name: { 'zh-TW': '右京區（嵐山）', 'zh-CN': '右京区（岚山）', en: 'Ukyo (Arashiyama)', ja: '右京区（嵐山）' }, lat: 35.0094, lon: 135.6668 },
            { id: 'higashiyama', name: { 'zh-TW': '東山區', 'zh-CN': '东山区', en: 'Higashiyama', ja: '東山区' }, lat: 34.997, lon: 135.776 }
          ]
        },
        {
          id: 'jp-osa',
          name: { 'zh-TW': '大阪府', 'zh-CN': '大阪府', en: 'Osaka', ja: '大阪府' },
          lat: 34.6937, lon: 135.5023,
          districts: [
            { id: 'chuo-osa', name: { 'zh-TW': '中央區（心齋橋）', 'zh-CN': '中央区（心斋桥）', en: 'Chuo (Shinsaibashi)', ja: '中央区' }, lat: 34.6751, lon: 135.5013 },
            { id: 'kita-osa', name: { 'zh-TW': '北區（梅田）', 'zh-CN': '北区（梅田）', en: 'Kita (Umeda)', ja: '北区（梅田）' }, lat: 34.7025, lon: 135.4959 }
          ]
        }
      ]
    },
    {
      code: 'HK',
      name: { 'zh-TW': '香港', 'zh-CN': '香港', en: 'Hong Kong', ja: '香港' },
      cities: [
        {
          id: 'hk-hk',
          name: { 'zh-TW': '香港', 'zh-CN': '香港', en: 'Hong Kong', ja: '香港' },
          lat: 22.3193, lon: 114.1694,
          districts: [
            { id: 'central', name: { 'zh-TW': '中西區（中環）', 'zh-CN': '中西区（中环）', en: 'Central', ja: '中環' }, lat: 22.2819, lon: 114.1583 },
            { id: 'tst', name: { 'zh-TW': '油尖旺區（尖沙咀）', 'zh-CN': '油尖旺区（尖沙咀）', en: 'Tsim Sha Tsui', ja: '尖沙咀' }, lat: 22.2988, lon: 114.1722 },
            { id: 'wanchai', name: { 'zh-TW': '灣仔區（銅鑼灣）', 'zh-CN': '湾仔区（铜锣湾）', en: 'Causeway Bay', ja: '銅鑼湾' }, lat: 22.28, lon: 114.185 }
          ]
        }
      ]
    },
    {
      code: 'SG',
      name: { 'zh-TW': '新加坡', 'zh-CN': '新加坡', en: 'Singapore', ja: 'シンガポール' },
      cities: [
        {
          id: 'sg-sg',
          name: { 'zh-TW': '新加坡', 'zh-CN': '新加坡', en: 'Singapore', ja: 'シンガポール' },
          lat: 1.3521, lon: 103.8198,
          districts: [
            { id: 'orchard', name: { 'zh-TW': '烏節路 Orchard', 'zh-CN': '乌节路 Orchard', en: 'Orchard', ja: 'オーチャード' }, lat: 1.3048, lon: 103.8318 },
            { id: 'marina', name: { 'zh-TW': '濱海灣 Marina Bay', 'zh-CN': '滨海湾 Marina Bay', en: 'Marina Bay', ja: 'マリーナベイ' }, lat: 1.2834, lon: 103.8607 }
          ]
        }
      ]
    },
    {
      code: 'KR',
      name: { 'zh-TW': '韓國', 'zh-CN': '韩国', en: 'South Korea', ja: '韓国' },
      cities: [
        {
          id: 'kr-sel',
          name: { 'zh-TW': '首爾', 'zh-CN': '首尔', en: 'Seoul', ja: 'ソウル' },
          lat: 37.5665, lon: 126.978,
          districts: [
            { id: 'gangnam', name: { 'zh-TW': '江南區', 'zh-CN': '江南区', en: 'Gangnam', ja: '江南区' }, lat: 37.5172, lon: 127.0473 },
            { id: 'seongsu', name: { 'zh-TW': '聖水洞', 'zh-CN': '圣水洞', en: 'Seongsu-dong', ja: '聖水洞' }, lat: 37.5446, lon: 127.0559 },
            { id: 'hannam', name: { 'zh-TW': '漢南洞', 'zh-CN': '汉南洞', en: 'Hannam-dong', ja: '漢南洞' }, lat: 37.5347, lon: 127.0025 }
          ]
        }
      ]
    },
    {
      code: 'US',
      name: { 'zh-TW': '美國', 'zh-CN': '美国', en: 'United States', ja: 'アメリカ' },
      cities: [
        {
          id: 'us-nyc',
          name: { 'zh-TW': '紐約 New York', 'zh-CN': '纽约 New York', en: 'New York', ja: 'ニューヨーク' },
          lat: 40.7128, lon: -74.006,
          districts: [
            { id: 'soho', name: { 'zh-TW': '曼哈頓 SoHo', 'zh-CN': '曼哈顿 SoHo', en: 'SoHo, Manhattan', ja: 'ソーホー' }, lat: 40.7233, lon: -74.003 },
            { id: 'brooklyn', name: { 'zh-TW': '布魯克林 Brooklyn', 'zh-CN': '布鲁克林 Brooklyn', en: 'Brooklyn', ja: 'ブルックリン' }, lat: 40.6782, lon: -73.9442 }
          ]
        },
        {
          id: 'us-la',
          name: { 'zh-TW': '洛杉磯 Los Angeles', 'zh-CN': '洛杉矶 Los Angeles', en: 'Los Angeles', ja: 'ロサンゼルス' },
          lat: 34.0522, lon: -118.2437,
          districts: [
            { id: 'beverly', name: { 'zh-TW': '比佛利山莊', 'zh-CN': '比佛利山庄', en: 'Beverly Hills', ja: 'ビバリーヒルズ' }, lat: 34.0736, lon: -118.4004 }
          ]
        }
      ]
    },
    {
      code: 'GB',
      name: { 'zh-TW': '英國', 'zh-CN': '英国', en: 'United Kingdom', ja: 'イギリス' },
      cities: [
        {
          id: 'gb-lon',
          name: { 'zh-TW': '倫敦 London', 'zh-CN': '伦敦 London', en: 'London', ja: 'ロンドン' },
          lat: 51.5072, lon: -0.1276,
          districts: [
            { id: 'mayfair', name: { 'zh-TW': '梅費爾 Mayfair', 'zh-CN': '梅费尔 Mayfair', en: 'Mayfair', ja: 'メイフェア' }, lat: 51.5095, lon: -0.1476 },
            { id: 'soho-lon', name: { 'zh-TW': '蘇活區 Soho', 'zh-CN': '苏活区 Soho', en: 'Soho', ja: 'ソーホー' }, lat: 51.5136, lon: -0.1365 }
          ]
        }
      ]
    },
    {
      code: 'FR',
      name: { 'zh-TW': '法國', 'zh-CN': '法国', en: 'France', ja: 'フランス' },
      cities: [
        {
          id: 'fr-par',
          name: { 'zh-TW': '巴黎 Paris', 'zh-CN': '巴黎 Paris', en: 'Paris', ja: 'パリ' },
          lat: 48.8566, lon: 2.3522,
          districts: [
            { id: 'marais', name: { 'zh-TW': '瑪黑區 Le Marais', 'zh-CN': '玛黑区 Le Marais', en: 'Le Marais', ja: 'マレ地区' }, lat: 48.8575, lon: 2.3584 },
            { id: 'stgermain', name: { 'zh-TW': '聖日耳曼區', 'zh-CN': '圣日耳曼区', en: 'Saint-Germain', ja: 'サン＝ジェルマン' }, lat: 48.8539, lon: 2.3338 }
          ]
        }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     6-Group / 50+ Brand Pure Manufacturing Date Batch Decoder Engine
     Supports Autocomplete search (EN + ZH aliases), bottle age & confidence badge
     -------------------------------------------------------------------------- */
  const BATCH_GROUP_META = {
    lvmh: {
      label: { 'zh-TW': 'LVMH 集團規則', 'zh-CN': 'LVMH 集团规则', en: 'LVMH Group Rule', ja: 'LVMHグループ規則' },
      hint: {
        'zh-TW': '瓶底雷射刻字或紙盒底壓印 · 常見 4 碼（首碼年份＋次碼月份 A–M 跳 I），例：5B01',
        'zh-CN': '瓶底激光刻字或纸盒底压印 · 常见 4 码（首码年份＋次码月份 A–M 跳 I），例：5B01',
        en: 'Engraved on bottle base or box · Usually 4 chars (1st digit year + 2nd letter month A–M skip I), e.g. 5B01',
        ja: 'ボトル底面刻印または箱底 · 通常4桁（1桁目年＋2桁目月 A〜M※I除く）例：5B01'
      }
    },
    estee: {
      label: { 'zh-TW': 'Estée Lauder 集團規則', 'zh-CN': 'Estée Lauder 集团规则', en: 'Estée Lauder Group Rule', ja: 'エスティローダーグループ規則' },
      hint: {
        'zh-TW': '瓶底貼紙或紙盒底黑字 · 常見 3 碼（次碼月份 1–9/A/B/C＋末碼年份），例：A65',
        'zh-CN': '瓶底贴纸或纸盒底黑字 · 常见 3 码（次码月份 1–9/A/B/C＋末码年份），例：A65',
        en: 'Bottle base sticker or box · Usually 3 chars (2nd char month 1–9/A/B/C + 3rd digit year), e.g. A65',
        ja: 'ボトル底面シールまたは箱底 · 通常3桁（2桁目月 1–9/A/B/C＋3桁目年）例：A65'
      }
    },
    loreal: {
      label: { 'zh-TW': "L'Oréal 萊雅集團規則", 'zh-CN': "L'Oréal 欧莱雅集团规则", en: "L'Oréal Group Rule", ja: 'ロレアルグループ規則' },
      hint: {
        'zh-TW': '瓶底或紙盒條碼旁 · 常見 6 碼（第 3 碼年份字母 T~Z/A＋第 4 碼月份 1–9/O/N/D），例：38Y401',
        'zh-CN': '瓶底或纸盒条码旁 · 常见 6 码（第 3 码年份字母 T~Z/A＋第 4 码月份 1–9/O/N/D），例：38Y401',
        en: 'Bottle base or box barcode · Usually 6 chars (3rd letter year + 4th char month 1–9/O/N/D), e.g. 38Y401',
        ja: 'ボトル底面または箱バーコード横 · 通常6桁（3桁目年文字＋4桁目月）例：38Y401'
      }
    },
    puig: {
      label: { 'zh-TW': 'Puig 集團規則', 'zh-CN': 'Puig 集团规则', en: 'Puig Group Rule', ja: 'プーチグループ規則' },
      hint: {
        'zh-TW': '瓶底雷射或外盒底 · 常見 5 碼（首碼年份＋第 2–4 碼儒略日換算月份，或 4 碼 YDDD），例：51421',
        'zh-CN': '瓶底激光或外盒底 · 常见 5 码（首码年份＋第 2–4 码儒略日换算月份，或 4 码 YDDD），例：51421',
        en: 'Bottle base laser or box · Usually 5 digits (1st year + digits 2–4 Julian day, or 4-digit YDDD), e.g. 51421',
        ja: 'ボトル底面または箱底 · 通常5桁（1桁目年＋2〜4桁目通算日）例：51421'
      }
    },
    chanel: {
      label: { 'zh-TW': 'Chanel 獨立循環規則', 'zh-CN': 'Chanel 独立循环规则', en: 'Chanel Rolling Cycle', ja: 'シャネル独自循環規則' },
      hint: {
        'zh-TW': '瓶身背面下方雷射刻字或盒底壓印 · 常見 4 碼純數字循環推算，例：0401',
        'zh-CN': '瓶身背面下方激光刻字或盒底压印 · 常见 4 码纯数字循环推算，例：0401',
        en: 'Laser etched on lower back of bottle or embossed on box · 4 digits rolling monthly cycle, e.g. 0401',
        ja: 'ボトル背面下部または箱底刻印 · 4桁数字の月次循環方式 例：0401'
      }
    },
    hermes: {
      label: { 'zh-TW': 'Hermès 獨立字母規則', 'zh-CN': 'Hermès 独立字母规则', en: 'Hermès Independent Rule', ja: 'エルメス独自規則' },
      hint: {
        'zh-TW': '瓶底刻字或盒底 · 常見 5 碼（年份字母對照如 4/5 或首字年份＋儒略日），例：5120A 或 EAA12',
        'zh-CN': '瓶底刻字或盒底 · 常见 5 码（年份字母对照或首字年份＋儒略日），例：5120A 或 EAA12',
        en: 'Bottle base or box · Usually 5 chars (year letter mapping or YDDD format), e.g. 5120A or EAA12',
        ja: 'ボトル底面または箱底 · 通常5桁（年文字対応または通算日）例：5120A / EAA12'
      }
    },
    coty: {
      label: { 'zh-TW': 'Coty / 儒略日 4 碼規則', 'zh-CN': 'Coty / 儒略日 4 码规则', en: 'Coty / 4-Digit Julian Rule', ja: 'コティ／4桁通算日規則' },
      hint: {
        'zh-TW': '瓶底或盒底噴碼 · 常見 4 碼數字（首碼年份＋後 3 碼當年天數），例：5186',
        'zh-CN': '瓶底或盒底喷码 · 常见 4 码数字（首码年份＋后 3 码当年天数），例：5186',
        en: 'Printed on bottle or box base · 4 digits (1st year + 3-digit day of year), e.g. 5186',
        ja: 'ボトルまたは箱底面印字 · 4桁数字（1桁目年＋下3桁通算日）例：5186'
      }
    },
    independent: {
      label: { 'zh-TW': '獨立沙龍品牌規則', 'zh-CN': '独立沙龙品牌规则', en: 'Independent Niche Rule', ja: '独立メゾン規則' },
      hint: {
        'zh-TW': '瓶底貼紙、雷射刻字或紙盒底 · 常見 4～7 碼（YYMMDD、儒略日或品牌專屬編碼）',
        'zh-CN': '瓶底贴纸、激光刻字或纸盒底 · 常见 4～7 码（YYMMDD、儒略日或品牌专属编码）',
        en: 'Bottle base label/etching or box · Usually 4–7 chars (YYMMDD, Julian day, or house format)',
        ja: 'ボトル底面シール・刻印・箱底 · 通常4〜7桁（YYMMDD・通算日・独自形式）'
      }
    }
  };

  const BATCH_BRANDS = [
    // 1) LVMH Group (4-char: digit year + month letter A-M skip I)
    { id: 'dior', name: 'Dior', aliases: '迪奧 迪奥 Christian Dior Parfums', group: 'lvmh', sample: '5B01' },
    { id: 'guerlain', name: 'Guerlain', aliases: '嬌蘭 娇兰 ゲラン', group: 'lvmh', sample: '4K03' },
    { id: 'mfk', name: 'Maison Francis Kurkdjian (MFK)', aliases: 'MFK 梵詩柯香 梵诗柯香 メゾンフランシスクルジャン', group: 'lvmh', sample: '5C02', altGroup: 'julian5' },
    { id: 'acqua_di_parma', name: 'Acqua di Parma', aliases: '帕爾瑪之水 帕尔玛之水 ADP', group: 'lvmh', sample: '5D01' },
    { id: 'loewe', name: 'LOEWE', aliases: '羅意威 罗意威 ロエベ', group: 'lvmh', sample: '4H02' },
    { id: 'givenchy', name: 'Givenchy', aliases: '紀梵希 纪梵希 ジバンシイ', group: 'lvmh', sample: '5A04' },
    { id: 'kenzo', name: 'Kenzo', aliases: '高田賢三 高田贤三 ケンゾー', group: 'lvmh', sample: '4M01' },
    { id: 'celine', name: 'Celine', aliases: '思琳 賽琳 セリーヌ', group: 'lvmh', sample: '5E01' },
    { id: 'fendi', name: 'Fendi', aliases: '芬迪 フェンディ', group: 'lvmh', sample: '4J02' },

    // 2) Estée Lauder Group (3-char: X + month 1-9/A/B/C + year digit)
    { id: 'le_labo', name: 'Le Labo', aliases: '勒萊柏 实验室 香水實驗室 ルラボ', group: 'estee', sample: 'A65' },
    { id: 'jo_malone', name: 'Jo Malone London', aliases: '祖瑪瓏 祖马龙 ジョーマローン', group: 'estee', sample: 'B44' },
    { id: 'tom_ford', name: 'Tom Ford', aliases: '湯姆福特 汤姆福特 TF トムフォード', group: 'estee', sample: 'A95' },
    { id: 'frederic_malle', name: 'Frederic Malle', aliases: '馥馬爾 馥马尔 Éditions de Parfums Frédéric Malle フレデリックマル', group: 'estee', sample: 'A25' },
    { id: 'kilian', name: 'Kilian Paris', aliases: '凱利安 凯利安 By Kilian キリアン', group: 'estee', sample: 'C36' },
    { id: 'byredo', name: 'Byredo', aliases: '柏芮朵 百瑞德 バイレード', group: 'estee', sample: 'A85', altGroup: 'julian4' },
    { id: 'estee_lauder', name: 'Estée Lauder', aliases: '雅詩蘭黛 雅诗兰黛 エスティローダー', group: 'estee', sample: 'B75' },
    { id: 'aerin', name: 'Aerin', aliases: '雅芮 艾琳', group: 'estee', sample: 'A54' },
    { id: 'aramis', name: 'Aramis', aliases: '雅男士', group: 'estee', sample: 'C15' },

    // 3) L'Oréal Group (6-char: XX + year letter T..Z/A + month 1-9/O/N/D + XX)
    { id: 'aesop', name: 'Aesop', aliases: '伊索 イソップ', group: 'loreal', sample: '38Y401', altGroup: 'aesop', customHint: { 'zh-TW': '瓶身背面或盒底 · 新版萊雅 6 碼（如 38Y401）或經典 7 碼（如 12B0425）皆支援', 'zh-CN': '瓶身背面或盒底 · 新版欧莱雅 6 码（如 38Y401）或经典 7 码（如 12B0425）均支持', en: 'Bottle back or box · Supports both L’Oréal 6-char (38Y401) & classic 7-char (12B0425)', ja: 'ボトル背面・箱底 · 新ロレアル6桁（38Y401）および旧7桁（12B0425）両対応' } },
    { id: 'ysl', name: 'Yves Saint Laurent (YSL)', aliases: 'YSL 聖羅蘭 圣罗兰 イヴサンローラン', group: 'loreal', sample: '22Y800' },
    { id: 'giorgio_armani', name: 'Giorgio Armani', aliases: '亞曼尼 阿玛尼 Armani Privé アルマーニ', group: 'loreal', sample: '38Z102' },
    { id: 'maison_margiela', name: 'Maison Margiela (REPLICA)', aliases: '梅森馬吉拉 梅森马吉拉 馬吉拉 レプリカ', group: 'loreal', sample: '38Y401' },
    { id: 'prada', name: 'Prada', aliases: '普拉達 普拉达 プラダ', group: 'loreal', sample: '22X901' },
    { id: 'valentino', name: 'Valentino', aliases: '范倫鐵諾 华伦天奴 ヴァレンティノ', group: 'loreal', sample: '38Y300' },
    { id: 'lancome', name: 'Lancôme', aliases: '蘭蔻 兰蔻 ランコム', group: 'loreal', sample: '40Y601' },
    { id: 'atelier_cologne', name: 'Atelier Cologne', aliases: '歐瓏 欧珑 アトリエコロン', group: 'loreal', sample: '38X502' },
    { id: 'mugler', name: 'Mugler', aliases: '穆勒 蒂埃里穆勒', group: 'loreal', sample: '38Y201' },
    { id: 'viktor_rolf', name: 'Viktor&Rolf', aliases: '維果羅夫 维果罗夫', group: 'loreal', sample: '22Y700' },
    { id: 'ralph_lauren', name: 'Ralph Lauren', aliases: '雷夫羅倫 拉夫劳伦', group: 'loreal', sample: '38X400' },
    { id: 'diesel', name: 'Diesel', aliases: '迪賽 迪赛', group: 'loreal', sample: '22W901' },

    // 4) Puig Group (5-char: 1st digit year + digits 2-4 Julian day, also supports 4-digit YDDD)
    { id: 'penhaligons', name: "Penhaligon's", aliases: '潘海利根 ペンハリガン', group: 'puig', sample: '51421' },
    { id: 'lartisan', name: "L'Artisan Parfumeur", aliases: '阿蒂仙之香 阿蒂仙 ラルチザン', group: 'puig', sample: '50981' },
    { id: 'jpg', name: 'Jean Paul Gaultier', aliases: '高堤耶 高缇耶 JPG ジャンポールゴルチエ', group: 'puig', sample: '42751' },
    { id: 'carolina_herrera', name: 'Carolina Herrera', aliases: '卡羅琳娜 卡罗琳娜 CH', group: 'puig', sample: '51102' },
    { id: 'paco_rabanne', name: 'Paco Rabanne', aliases: '帕高 Rabanne パコラバンヌ', group: 'puig', sample: '50641' },
    { id: 'dries_van_noten', name: 'Dries Van Noten', aliases: '德賴斯范諾頓 DVN ドリスヴァンノッテン', group: 'puig', sample: '51801' },
    { id: 'nina_ricci', name: 'Nina Ricci', aliases: '蓮娜麗姿 莲娜丽姿 ニナリッチ', group: 'puig', sample: '42051' },
    { id: 'comme_des_garcons', name: 'Comme des Garçons', aliases: '川久保玲 CDG コムデギャルソン', group: 'puig', sample: '50451' },

    // 5) Independent & Specialty Houses
    { id: 'chanel', name: 'Chanel', aliases: '香奈兒 香奈儿 シャネル', group: 'chanel', sample: '0401' },
    { id: 'hermes', name: 'Hermès', aliases: '愛馬仕 爱马仕 エルメス', group: 'hermes', sample: 'EAA12' },
    { id: 'diptyque', name: 'Diptyque', aliases: '蒂普提克 迪普提克 ディプティック', group: 'independent', subRule: 'diptyque', sample: '250915', customHint: { 'zh-TW': '瓶底貼紙或盒底 · 常見 6 碼 YYMMDD（如 250915）或 5 碼儒略日', 'zh-CN': '瓶底贴纸或盒底 · 常见 6 码 YYMMDD（如 250915）或 5 码儒略日', en: 'Bottle sticker or box · Usually 6-digit YYMMDD (e.g. 250915) or 5-digit Julian', ja: 'ボトル底面シール・箱底 · 6桁YYMMDD（250915）または5桁通算日' } },
    { id: 'creed', name: 'Creed', aliases: '克雷德 信仰 クリード', group: 'independent', subRule: 'creed', sample: 'F002124', customHint: { 'zh-TW': '瓶身背面下方雷射刻字 · 新版 F 批號（如 F002124）或經典 CM 批號', 'zh-CN': '瓶身背面下方激光刻字 · 新版 F 批号（如 F002124）或经典 CM 批号', en: 'Lower back laser etch · Modern F-batch (F002124) or classic CM code', ja: 'ボトル背面下部刻印 · 新Fバッチ（F002124）または旧CM形式' } },
    { id: 'narciso_rodriguez', name: 'Narciso Rodriguez', aliases: '納西索 纳西索 ナルシソロドリゲス', group: 'coty', sample: '5126' },
    { id: 'bvlgari', name: 'Bvlgari', aliases: '寶格麗 宝格丽 ブルガリ', group: 'independent', subRule: 'bvlgari', sample: '10N45A1' },
    { id: 'burberry', name: 'Burberry', aliases: '博柏利 巴寶莉 バーバリー', group: 'coty', sample: '5190' },
    { id: 'parfums_de_marly', name: 'Parfums de Marly', aliases: '瑪麗之香 玛丽之香 PDM パルファムドゥマルリー', group: 'independent', subRule: 'pdm', sample: '428025' },
    { id: 'ex_nihilo', name: 'Ex Nihilo', aliases: '迷漾之境 艾克妮洛 エクスニヒロ', group: 'independent', subRule: 'julian5', sample: '25132' },
    { id: 'perfumer_h', name: 'Perfumer H', aliases: '林恩哈里斯 英國手工香 パフューマーエイチ', group: 'independent', subRule: 'diptyque', sample: '250618' },
    { id: 'ds_durga', name: 'DS & Durga', aliases: 'D.S. & Durga 紐約小眾香', group: 'independent', subRule: 'julian5', sample: '25115' },
    { id: 'dolce_gabbana', name: 'Dolce & Gabbana', aliases: '杜嘉班納 杜嘉班纳 D&G ドルチェ＆ガッバーナ', group: 'coty', sample: '5104' },
    { id: 'chloe', name: 'Chloé', aliases: '蔻依 克洛伊 クロエ', group: 'coty', sample: '5210' },
    { id: 'gucci', name: 'Gucci', aliases: '古馳 古驰 グッチ', group: 'coty', sample: '5144' },
    { id: 'calvin_klein', name: 'Calvin Klein', aliases: 'CK 卡文克萊 卡尔文克莱恩', group: 'coty', sample: '5088' },
    { id: 'versace', name: 'Versace', aliases: '凡賽斯 范思哲 ヴェルサーチェ', group: 'independent', subRule: 'julian5', sample: '25074' },
    { id: 'initio', name: 'Initio Parfums Privés', aliases: '因尼西奧 伊尼希奥', group: 'independent', subRule: 'pdm', sample: '419525' },
    { id: 'amouage', name: 'Amouage', aliases: '愛慕 爱慕 アムアージュ', group: 'independent', subRule: 'julian5', sample: '25102' },
    { id: 'xerjoff', name: 'Xerjoff', aliases: '希爵夫 セルヨッフ', group: 'independent', subRule: 'julian5', sample: '25055' },
    { id: 'memo_paris', name: 'Memo Paris', aliases: '玫默 メモパリ', group: 'independent', subRule: 'julian5', sample: '25160' },
    { id: 'serge_lutens', name: 'Serge Lutens', aliases: '蘆丹氏 芦丹氏 セルジュルタンス', group: 'coty', sample: '5132' },
    { id: 'issey_miyake', name: 'Issey Miyake', aliases: '三宅一生 イッセイミヤケ', group: 'coty', sample: '5072' }
  ];

  function dayOfYearToMonthDay(year, dayOfYear) {
    if (dayOfYear < 1 || dayOfYear > 366) return null;
    const d = new Date(Date.UTC(year, 0, 1));
    d.setUTCDate(dayOfYear);
    if (d.getUTCFullYear() !== year) return null;
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate()
    };
  }

  function resolveRecentYearDigit(digit) {
    const nowYear = new Date().getFullYear();
    const d = Number(digit);
    if (Number.isNaN(d) || d < 0 || d > 9) return null;
    const currentDecadeBase = Math.floor(nowYear / 10) * 10;
    let candidate = currentDecadeBase + d;
    if (candidate > nowYear) candidate -= 10;
    return candidate;
  }

  function computeBottleAge(year, month) {
    const now = new Date();
    const nowTotal = now.getFullYear() * 12 + now.getMonth();
    const mfgTotal = year * 12 + (month - 1);
    const diff = Math.max(0, nowTotal - mfgTotal);
    return { years: Math.floor(diff / 12), months: diff % 12, totalMonths: diff };
  }

  function makeDecodeSuccess(brandObj, code, year, month, day, confidence, ruleKey) {
    const grp = BATCH_GROUP_META[ruleKey || brandObj.group] || BATCH_GROUP_META.independent;
    return {
      ok: true,
      brand: brandObj.name,
      brandId: brandObj.id,
      code,
      year,
      month,
      day: day || null,
      age: computeBottleAge(year, month),
      confidence: confidence || 'high', // 'high' | 'medium' | 'estimated'
      groupLabel: grp.label
    };
  }

  function decodePerfumeBatch(brandIdOrName, rawCode) {
    const code = String(rawCode || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!code || code.length < 3) {
      return { ok: false, errorKey: 'batch_err_short' };
    }

    const qLower = String(brandIdOrName || '').trim().toLowerCase();
    const brandObj = BATCH_BRANDS.find(
      (b) => b.id === brandIdOrName || b.name.toLowerCase() === qLower
    );
    if (!brandObj) {
      return {
        ok: false,
        unlisted: true,
        brandInput: String(brandIdOrName || '').trim(),
        code,
        errorKey: 'batch_err_unlisted'
      };
    }

    const group = brandObj.group;
    const altGroup = brandObj.altGroup || '';
    const subRule = brandObj.subRule || '';

    // 1) LVMH Group (4-char: digit year + month letter A-M skip I)
    if (group === 'lvmh') {
      const m = code.match(/^([0-9])([A-HJ-M])[A-Z0-9]{2}$/);
      if (m) {
        const monthLetters = 'ABCDEFGHJKLM';
        const month = monthLetters.indexOf(m[2]) + 1;
        const year = resolveRecentYearDigit(m[1]);
        if (month >= 1 && month <= 12 && year) {
          return makeDecodeSuccess(brandObj, code, year, month, null, 'high', 'lvmh');
        }
      }
    }

    // 2) Estée Lauder Group (3-char like A65, B44, C36)
    if (group === 'estee') {
      const m = code.match(/^[A-Z0-9]([1-9ABC])([0-9])$/);
      if (m) {
        const monthMap = { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, A: 10, B: 11, C: 12 };
        const month = monthMap[m[1]];
        const year = resolveRecentYearDigit(m[2]);
        if (month && year) {
          return makeDecodeSuccess(brandObj, code, year, month, null, 'high', 'estee');
        }
      }
    }

    // 3) L'Oréal Group (6-char: 3rd letter T~Z/A/0/1 year + 4th char 1-9/O/N/D month)
    if (group === 'loreal') {
      const m = code.match(/^[A-Z0-9]{2}([A-Z0-9])([1-9OND])[A-Z0-9]{2}$/);
      if (m) {
        const yearMap = {
          N: 2016, P: 2017, R: 2018, S: 2019, T: 2020,
          U: 2021, V: 2022, W: 2023, X: 2024, Y: 2025, Z: 2026, A: 2027, '0': 2027, '1': 2028
        };
        const monthMap = { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, O: 10, N: 11, D: 12 };
        const year = yearMap[m[1]];
        const month = monthMap[m[2]];
        if (year && month) {
          return makeDecodeSuccess(brandObj, code, year, month, null, 'high', 'loreal');
        }
      }
    }

    // 3b) Classic Aesop (DD + letter + MM + YY e.g. 12B0425)
    if (altGroup === 'aesop' || brandObj.id === 'aesop') {
      const m = code.match(/^([0-3][0-9])[A-Z]([0-1][0-9])([0-9]{2})$/);
      if (m) {
        const day = parseInt(m[1], 10);
        const month = parseInt(m[2], 10);
        const year = 2000 + parseInt(m[3], 10);
        if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
          return makeDecodeSuccess(brandObj, code, year, month, day, 'high', 'independent');
        }
      }
    }

    // 4) Puig Group (5-digit: 1st digit year + digits 2-4 Julian day, or 4-digit YDDD)
    if (group === 'puig') {
      const m5 = code.match(/^([0-9])([0-3][0-9]{2})[0-9A-Z]$/);
      if (m5) {
        const year = resolveRecentYearDigit(m5[1]);
        const res = year ? dayOfYearToMonthDay(year, parseInt(m5[2], 10)) : null;
        if (res) return makeDecodeSuccess(brandObj, code, res.year, res.month, res.day, 'high', 'puig');
      }
      const m4 = code.match(/^([0-9])([0-3][0-9]{2})$/);
      if (m4) {
        const year = resolveRecentYearDigit(m4[1]);
        const res = year ? dayOfYearToMonthDay(year, parseInt(m4[2], 10)) : null;
        if (res) return makeDecodeSuccess(brandObj, code, res.year, res.month, res.day, 'high', 'puig');
      }
    }

    // 5) Chanel (4-digit rolling monthly cycle)
    if (group === 'chanel') {
      const m = code.match(/^([0-9]{2})[0-9]{2}$/);
      if (m) {
        const prefix = parseInt(m[1], 10);
        const baseYear = 2025;
        const baseMonth = 1;
        let offsetMonths;
        if (prefix >= 1 && prefix <= 36) offsetMonths = prefix - 1;
        else if (prefix >= 37 && prefix <= 99) offsetMonths = prefix - 100;
        else offsetMonths = -1;
        const totalMonths = baseYear * 12 + (baseMonth - 1) + offsetMonths;
        const year = Math.floor(totalMonths / 12);
        const month = (totalMonths % 12) + 1;
        return makeDecodeSuccess(brandObj, code, year, month, null, 'high', 'chanel');
      }
    }

    // 6) Hermès (5-char letter year mapping e.g. EAA12 -> E=2025, F=2026, G=2027, A-L month OR 4-5 digit Julian)
    if (group === 'hermes') {
      const mh = code.match(/^([A-H])([A-L])[A-Z0-9]{3}$/);
      if (mh) {
        const hYearMap = { A: 2021, B: 2022, C: 2023, D: 2024, E: 2025, F: 2026, G: 2027, H: 2028 };
        const year = hYearMap[mh[1]];
        const month = mh[2].charCodeAt(0) - 64;
        if (year && month >= 1 && month <= 12) {
          return makeDecodeSuccess(brandObj, code, year, month, null, 'medium', 'hermes');
        }
      }
      const mj = code.match(/^([0-9])([0-3][0-9]{2})[A-Z0-9]?$/);
      if (mj) {
        const year = resolveRecentYearDigit(mj[1]);
        const res = year ? dayOfYearToMonthDay(year, parseInt(mj[2], 10)) : null;
        if (res) return makeDecodeSuccess(brandObj, code, res.year, res.month, res.day, 'high', 'hermes');
      }
    }

    // 7) Independent rules: Diptyque / Perfumer H (YYMMDD)
    if (subRule === 'diptyque') {
      const m6 = code.match(/^([1-2][0-9])([0-1][0-9])([0-3][0-9])$/);
      if (m6) {
        const year = 2000 + parseInt(m6[1], 10);
        const month = parseInt(m6[2], 10);
        const day = parseInt(m6[3], 10);
        if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
          return makeDecodeSuccess(brandObj, code, year, month, day, 'high', 'independent');
        }
      }
    }

    // 8) Creed (F-batch or classic CM)
    if (subRule === 'creed') {
      const mf = code.match(/^F[0-9]{4}([2-9][0-9])$/);
      if (mf) {
        const year = 2000 + parseInt(mf[1], 10);
        const seq = parseInt(code.slice(1, 5), 10);
        const month = (seq % 12) + 1;
        return makeDecodeSuccess(brandObj, code, year, month, null, 'medium', 'independent');
      }
      const mc = code.match(/([1-2][0-9])([A-Z])[0-9]{2}$/);
      if (mc) {
        const year = 2000 + parseInt(mc[1], 10);
        const month = ((mc[2].charCodeAt(0) - 65) % 12) + 1;
        return makeDecodeSuccess(brandObj, code, year, month, null, 'medium', 'independent');
      }
    }

    // 9) Parfums de Marly / Initio (6-digit ending in YY or 7-digit)
    if (subRule === 'pdm') {
      const mp = code.match(/^([0-9])([0-3][0-9]{2})([1-2][0-9])$/);
      if (mp) {
        const year = 2000 + parseInt(mp[3], 10);
        const res = dayOfYearToMonthDay(year, parseInt(mp[2], 10));
        if (res) return makeDecodeSuccess(brandObj, code, res.year, res.month, res.day, 'medium', 'independent');
      }
    }

    // 10) Bvlgari (e.g. 10N45A1 -> digit+letter or YY in pos 4-5)
    if (subRule === 'bvlgari') {
      const mb = code.match(/^[0-9]{2}([A-Z])[0-9]([0-9])[A-Z0-9]{1,2}$/);
      if (mb) {
        const year = resolveRecentYearDigit(mb[2]);
        const month = ((mb[1].charCodeAt(0) - 65) % 12) + 1;
        if (year) return makeDecodeSuccess(brandObj, code, year, month, null, 'estimated', 'independent');
      }
    }

    // 11) Universal 5-digit Julian (YYDDD e.g. 25142 -> MFK, Ex Nihilo, DS & Durga, Amouage, Xerjoff)
    const j5 = code.match(/^([1-2][0-9])([0-3][0-9]{2})$/);
    if (j5) {
      const year = 2000 + parseInt(j5[1], 10);
      const res = dayOfYearToMonthDay(year, parseInt(j5[2], 10));
      if (res) return makeDecodeSuccess(brandObj, code, res.year, res.month, res.day, (altGroup === 'julian5' || subRule === 'julian5') ? 'high' : 'medium', group === 'lvmh' ? 'lvmh' : 'independent');
    }

    // 12) Universal 4-digit Julian (YDDD e.g. 5186 -> Coty, Byredo classic, Burberry, Narciso, Chloé, Gucci)
    const j4 = code.match(/^([0-9])([0-3][0-9]{2})[A-Z0-9]?$/);
    if (j4) {
      const year = resolveRecentYearDigit(j4[1]);
      const res = year ? dayOfYearToMonthDay(year, parseInt(j4[2], 10)) : null;
      if (res) return makeDecodeSuccess(brandObj, code, res.year, res.month, res.day, (group === 'coty' || altGroup === 'julian4') ? 'high' : 'medium', group === 'coty' ? 'coty' : 'independent');
    }

    // 13) ISO YYYYMMDD fallback
    const iso = code.match(/^(20[1-2][0-9])(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])$/);
    if (iso) {
      return makeDecodeSuccess(brandObj, code, parseInt(iso[1], 10), parseInt(iso[2], 10), parseInt(iso[3], 10), 'high', 'independent');
    }

    return { ok: false, errorKey: 'batch_err_format', brandObj };
  }

  global.SILLAGE_CONFIG = SILLAGE_CONFIG;
  global.KODO_CONFIG = SILLAGE_CONFIG;
  global.THEMES = THEMES;
  global.POST_VISUAL_EFFECTS = POST_VISUAL_EFFECTS;
  global.LUXURY_TEXTURES = LUXURY_TEXTURES;
  global.LUXURY_COLORS = LUXURY_COLORS;
  global.POPULAR_REGION_SHORTCUTS = POPULAR_REGION_SHORTCUTS;
  global.LOCATION_HIERARCHY = LOCATION_HIERARCHY;
  global.COUNTRIES_52 = COUNTRIES_52;
  global.QUICK_CITIES = QUICK_CITIES;
  global.BATCH_GROUP_META = BATCH_GROUP_META;
  global.BATCH_BRANDS = BATCH_BRANDS;
  global.mapWmoWeather = mapWmoWeather;
  global.getScentWeatherTip = getScentWeatherTip;
  global.fetchWeeklyWeather = fetchWeeklyWeather;
  global.searchWeatherCities = searchWeatherCities;
  global.decodePerfumeBatch = decodePerfumeBatch;
})(window);
