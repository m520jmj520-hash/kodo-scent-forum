#!/usr/bin/env node
/**
 * Kodo Scent Forum — Local Pre-Commit Build & Regression Check
 * Runs automatically via .git/hooks/pre-commit (or manually: node scripts/check-build.mjs)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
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
  '發文彈窗、表單送出與防靜默失敗驗證存在',
  indexHtml.includes('id="open-new-post-btn"') &&
    indexHtml.includes('id="create-post-form" novalidate') &&
    indexHtml.includes('id="create-sotd-form" novalidate') &&
    indexHtml.includes('showPostErr(') &&
    indexHtml.includes('showSotdErr(')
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
  'Supabase 連線設定、前後台同步與 RLS owner_handle 隔離完整',
  configJs.includes("SUPABASE_URL: 'https://ivzpmiqivdqrgplmcioe.supabase.co'") &&
    indexHtml.includes('window.supabase.createClient(') &&
    indexHtml.includes(".eq('owner_handle', myHandle)") &&
    indexHtml.includes('subscribeRealtime()') &&
    adminHtml.includes('window.supabase.createClient(') &&
    adminHtml.includes('hydrateThemeSubmissionsCloud()')
);

console.log(`\n結果摘要：${passed} 通過 / ${failed} 失敗\n`);
if (failed > 0) {
  process.exit(1);
}
