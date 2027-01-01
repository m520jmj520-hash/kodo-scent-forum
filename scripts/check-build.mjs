#!/usr/bin/env node
/**
 * Kodo Scent Forum — Local Pre-Commit Build & Regression Check
 * Runs automatically via .git/hooks/pre-commit (or manually: node scripts/check-build.mjs)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const rootDir = process.cwd();
let passed = 0;
let failed = 0;

function check(name, condition, detail = '') {
  if (condition) {
    console.log(`  [PASS] ${name}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${name}${detail ? ' — ' + detail : ''}`);
    failed++;
  }
}

function validateJsCode(label, jsCode) {
  const tmpFile = path.join(os.tmpdir(), `kodo-check-${Date.now()}-${Math.random().toString(16).slice(2)}.js`);
  fs.writeFileSync(tmpFile, jsCode, 'utf8');
  try {
    execFileSync(process.execPath, ['-c', tmpFile], { stdio: 'pipe' });
    check(`JS 語法有效：${label}`, true);
  } catch (err) {
    check(`JS 語法有效：${label}`, false, (err.stderr || err.message).toString().trim());
  } finally {
    try { fs.unlinkSync(tmpFile); } catch (_) {}
  }
}

function readUtf8(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

console.log('\n=== Kodo Scent Forum Pre-Commit Build Check ===\n');

const configJs = readUtf8('config.js');
const indexHtml = readUtf8('index.html');
const adminHtml = readUtf8('admin.html');
const manifestJson = readUtf8('manifest.json');

// 1. JS syntax checks (config.js + inline <script> blocks in index.html & admin.html)
validateJsCode('config.js', configJs);
for (const [fname, html] of [['index.html', indexHtml], ['admin.html', adminHtml]]) {
  const matches = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)];
  check(`${fname} 包含內嵌 <script> 區塊`, matches.length > 0);
  matches.forEach((m, i) => validateJsCode(`${fname} <script>#${i + 1}`, m[1]));
}

// Validate manifest.json
try {
  const mf = JSON.parse(manifestJson);
  check(
    'manifest.json 格式有效且品牌為 Kodo Scent Forum',
    typeof mf.name === 'string' && mf.name.includes('Kodo Scent Forum') && mf.short_name === 'Kodo Scent Forum'
  );
} catch (err) {
  check('manifest.json 格式有效', false, err.message);
}

// 2. Key DOM & functions exist
check(
  '發文／SOTD 彈窗開啟與送出函式完整定義且含明確錯誤明細',
  indexHtml.includes('id="open-new-post-btn"') &&
    indexHtml.includes('id="open-sotd-modal-btn"') &&
    indexHtml.includes('function openPostModal(') &&
    indexHtml.includes('function openSotdModal(') &&
    indexHtml.includes('window.openPostModal = openPostModal;') &&
    indexHtml.includes('window.openSotdModal = openSotdModal;') &&
    indexHtml.includes('const submitPostForm =') &&
    indexHtml.includes('const submitSotdForm =') &&
    indexHtml.includes('function getFormFieldVal(') &&
    indexHtml.includes('function renderPostEffectPickerBlock(') &&
    indexHtml.includes('function renderComposerPreviewCard(') &&
    indexHtml.includes('function renderComposerPhotoThumbGrid(') &&
    indexHtml.includes('id="create-post-form" novalidate') &&
    indexHtml.includes('id="create-sotd-form" novalidate') &&
    indexHtml.includes('彈窗發生異常：${errMsg}') &&
    indexHtml.includes('err && err.stack') &&
    !indexHtml.includes('lc.name[')
);

// Runtime VM sanity check on config.js FX metadata & modal helper integrity
try {
  const ctx = { window: {} };
  vm.runInNewContext(configJs, ctx);
  const w = ctx.window;
  const langs = ['zh-TW', 'zh-CN', 'en', 'ja'];
  const fxOk =
    Array.isArray(w.POST_VISUAL_EFFECTS) &&
    w.POST_VISUAL_EFFECTS.length >= 7 &&
    w.POST_VISUAL_EFFECTS.every((ef) => ef.id && ef.name && ef.desc && langs.every((lg) => ef.name[lg] && ef.desc[lg]));
  const texOk =
    Array.isArray(w.LUXURY_TEXTURES) &&
    w.LUXURY_TEXTURES.length >= 3 &&
    w.LUXURY_TEXTURES.every((lt) => lt.id && lt.name && langs.every((lg) => lt.name[lg]));
  const colOk =
    Array.isArray(w.LUXURY_COLORS) &&
    w.LUXURY_COLORS.length >= 5 &&
    w.LUXURY_COLORS.every((lc) => lc.hex && (lc.label || lc.name) && langs.every((lg) => (lc.label || lc.name)[lg]));
  check('config.js Pro 特效／奢華紋理／配色資料結構 4 語系完整（防彈窗 undefined 報錯）', fxOk && texOk && colOk);

  const expectedThemes = [
    ['arashiyama-hinoki', '#031709', '#141d18', '#bdd0c6', 'forest-mist'],
    ['kyoto-incense', '#0d0d0f', '#211b1f', '#c7c9d1', 'incense-rise'],
    ['smoked-iris', '#0e0c12', '#1c1826', '#cac2e0', 'twilight-dust'],
    ['sandalwood-amber', '#210000', '#4d4646', '#a68771', 'hearth-ember'],
    ['glacier-white-tea', '#fff7eb', '#ebebeb', '#545050', 'sunbeam-glide'],
    ['sea-mist-celadon', '#102329', '#233d2e', '#47baa1', 'celadon-tide']
  ];
  const themesOk = expectedThemes.every(([id, bg, surf, acc, fxId]) => {
    const th = (w.THEMES || []).find((x) => x.id === id);
    return (
      th &&
      th.fxId === fxId &&
      th.vars['--bg'].toLowerCase() === bg &&
      th.vars['--surface'].toLowerCase() === surf &&
      th.vars['--accent'].toLowerCase() === acc &&
      langs.every((lg) => th.name[lg] && th.desc[lg] && th.fxName[lg] && th.fxDesc[lg])
    );
  });
  check('6 套精選主題色票、介紹與專屬主題動態特效 (Theme FX) 完整', themesOk && indexHtml.includes('id="toggle-theme-fx"') && indexHtml.includes('prefers-reduced-motion'));
} catch (err) {
  check('config.js 執行期資料結構驗證', false, err.message);
}

// Check item 2, 3, 4, 5, 6, 7 regressions
const settingsFnStart = indexHtml.indexOf('function renderSettingsTab()');
const settingsSlice = settingsFnStart >= 0 ? indexHtml.slice(settingsFnStart, settingsFnStart + 9000) : '';
const idxProfile = settingsSlice.indexOf('id="nickname-form"');
const idxLocation = settingsSlice.indexOf('id="global-loc-search-input"');
const idxMgmt = settingsSlice.indexOf('renderContentManagementSection(L)');
check(
  '個人設定區塊順序正確（個人檔案 → 預設常用地點 → 我的內容管理）',
  idxProfile > 0 && idxLocation > idxProfile && idxMgmt > idxLocation
);

check(
  '已徹底移除「主題模板投稿」與「自訂背景圖」功能（前後台同步清理）',
  !indexHtml.includes('submit-theme-form') &&
    !indexHtml.includes('pro-bg-upload') &&
    !indexHtml.includes('custom-bg-layer') &&
    !adminHtml.includes('themeSubmissions') &&
    !adminHtml.includes('主題投稿審核')
);

check(
  '前後台未讀紅點持久化已讀邏輯 ＋ 官方公告詳情彈窗完整',
  indexHtml.includes('function markDmThreadRead(') &&
    indexHtml.includes('function markAnnouncementRead(') &&
    indexHtml.includes("activeModal.type === 'announcement-detail'") &&
    indexHtml.includes('data-open-announcement=') &&
    adminHtml.includes('ADMIN_READ_STATE_KEY') &&
    adminHtml.includes('function markAdminChatRead(') &&
    adminHtml.includes('function markAdminDisputeRead(')
);

check(
  '已移除所有「LINE 雙層對話」等內部開發術語（前後台同步清理）',
  !/\bLINE\b|LINE-Style|雙層對話|双层对话/.test(indexHtml) &&
    !/\bLINE\b|LINE-Style|雙層對話|双层对话/.test(adminHtml)
);

check(
  'SOTD 卡片與留言一鍵翻譯函式與備援機制存在',
  indexHtml.includes('data-toggle-sotd-translate') &&
    indexHtml.includes('data-toggle-comment-translate') &&
    indexHtml.includes('async function requestLiveTranslation(') &&
    indexHtml.includes('function offlineFragranceTranslate(')
);

check(
  '底部導覽列正中央為「✉️ 訊息」且已移除頂部重複信封鈕',
  indexHtml.includes("{ id: 'messages', icon: '✉️'") &&
    !indexHtml.includes('id="nav-dm-btn"') &&
    indexHtml.includes('function renderMessagesTab()')
);

check(
  '私人訊息分頁含總通知開關＋個別「提醒中／已靜音」＋官方鎖定標章',
  indexHtml.includes('id="dm-toggle-member-notif"') &&
    indexHtml.includes('data-toggle-thread-mute') &&
    indexHtml.includes('🔔 提醒中') &&
    indexHtml.includes('🔕 已靜音') &&
    indexHtml.includes('強制提醒 · 不可靜音')
);

check(
  '個人設定已全面改名且含全球 Open-Meteo 地點即時聯想搜尋（不顯示座標）',
  indexHtml.includes("settings: '個人設定'") &&
    indexHtml.includes("settings: '个人设置'") &&
    indexHtml.includes("settings: 'Profile & Settings'") &&
    indexHtml.includes('id="global-loc-search-input"') &&
    indexHtml.includes('id="global-loc-dropdown"') &&
    configJs.includes('https://geocoding-api.open-meteo.com/v1/search?name=') &&
    !indexHtml.includes('我的與設定')
);

// 3. Batch feature, external batch links & legacy brand "Sillage" completely removed
const allText = `${configJs}\n${indexHtml}\n${adminHtml}\n${manifestJson}`;
check('已徹底移除舊品牌字詞 Sillage', !/sillage/i.test(allText));
check(
  '已徹底移除批號查詢功能與外部查批號連結',
  !indexHtml.includes('renderBatchTab') &&
    !configJs.includes('BATCH_BRANDS') &&
    !configJs.includes('decodePerfumeBatch') &&
    !/checkfresh|checkcosmetic/i.test(allText)
);

// 4. Supabase client, RLS owner_handle & frontend/admin sync intact
check(
  'Supabase 連線設定、欄位清理防呆、前後台同步與 RLS owner_handle 隔離完整',
  configJs.includes("SUPABASE_URL: 'https://ivzpmiqivdqrgplmcioe.supabase.co'") &&
    indexHtml.includes('window.supabase.createClient(') &&
    indexHtml.includes('async _insertPostsTableSafe(') &&
    indexHtml.includes('async _updatePostsTableSafe(') &&
    indexHtml.includes(".eq('owner_handle', myHandle)") &&
    indexHtml.includes('subscribeRealtime()') &&
    adminHtml.includes('window.supabase.createClient(') &&
    adminHtml.includes('adminCloudSync.hydrateAll(')
);

console.log(`\n結果摘要：${passed} 通過 / ${failed} 失敗\n`);
if (failed > 0) {
  process.exit(1);
}
