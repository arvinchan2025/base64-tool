/**
 * app.js — 页面 UI 逻辑（零网络、纯本地）。
 *
 * 切换字符集/URL-safe、编码/解码、批量逐行、文件→Base64（含 50MB 拦截）、复制剪贴板、下载。
 * 所有计算复用核心库 src/core.js（纯 ES Module，浏览器内运行，无任何网络请求）。
 */

import {
  encode,
  decode,
  process,
  readAsBase64,
  base64ToDownload,
  checkSizeLimit,
} from './core.js';

const $ = (id) => document.getElementById(id);

const elCharset = $('charset');
const elUrlSafe = $('urlsafe');
const elInput = $('input-text');
const elOutput = $('output-text');
const elTextStatus = $('text-status');
const elBatchInput = $('batch-input');
const elBatchOutput = $('batch-output');
const elBatchStatus = $('batch-status');
const elFileInput = $('file-input');
const elBtnFileEncode = $('btn-file-encode');
const elFileStatus = $('file-status');
const elFileResultWrap = $('file-result-wrap');
const elFileOutput = $('file-output');
const elBtnFileCopy = $('btn-file-copy');
const elBtnFileDownload = $('btn-file-download');

let lastFileDataUrl = null;
let lastFileMime = 'application/octet-stream';
let lastFileName = 'base64-download.bin';

function currentCharset() {
  return elCharset.value;
}
function currentUrlSafe() {
  return elUrlSafe.checked;
}

function showStatus(el, msg, type) {
  el.textContent = msg || '';
  el.className = 'status' + (type ? ` ${type}` : '');
}

function setError(el, msg) {
  showStatus(el, msg, 'error');
}
function setSuccess(el, msg) {
  showStatus(el, msg, 'success');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // clipboard API 不可用时回退到 execCommand
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e2) {
      return false;
    }
  }
}

/* ---------------- 文本编解码 ---------------- */
function doEncode() {
  const str = elInput.value;
  const res = encode(str, currentCharset(), { urlSafe: currentUrlSafe() });
  if (res.ok) {
    elOutput.value = res.value;
    setSuccess(elTextStatus, `编码成功（${currentCharset()}${currentUrlSafe() ? ' · URL-safe' : ''}）。`);
  } else {
    elOutput.value = '';
    setError(elTextStatus, res.error);
  }
}

function doDecode() {
  const str = elInput.value;
  const res = decode(str, currentCharset(), { urlSafe: currentUrlSafe() });
  if (res.ok) {
    elOutput.value = res.value;
    setSuccess(elTextStatus, `解码成功（${currentCharset()}）。`);
  } else {
    elOutput.value = '';
    setError(elTextStatus, res.error);
  }
}

$('btn-encode').addEventListener('click', doEncode);
$('btn-decode').addEventListener('click', doDecode);

$('btn-clear').addEventListener('click', () => {
  elInput.value = '';
  elOutput.value = '';
  showStatus(elTextStatus, '');
});

$('btn-copy').addEventListener('click', async () => {
  if (!elOutput.value) {
    setError(elTextStatus, '没有可复制的结果。');
    return;
  }
  const ok = await copyText(elOutput.value);
  setSuccess(elTextStatus, ok ? '已复制到剪贴板。' : '复制失败，请手动选择复制。');
});

$('btn-swap').addEventListener('click', () => {
  const tmp = elInput.value;
  elInput.value = elOutput.value;
  elOutput.value = tmp;
});

/* ---------------- 批量逐行 ---------------- */
function runBatch(dir) {
  const lines = elBatchInput.value;
  const res = process(lines, dir, currentCharset(), { urlSafe: currentUrlSafe() });
  elBatchOutput.value = res.lines.join('\n');
  if (res.ok) {
    setSuccess(elBatchStatus, `批量${dir === 'encode' ? '编码' : '解码'}完成，共 ${res.lines.length} 行。`);
  } else {
    const detail = res.errors.map((e) => `第 ${e.line} 行：${e.msg}`).join('；');
    setError(elBatchStatus, `${res.errors.length} 行失败：${detail}`);
  }
}

$('btn-batch-encode').addEventListener('click', () => runBatch('encode'));
$('btn-batch-decode').addEventListener('click', () => runBatch('decode'));

/* ---------------- 文件 ---------------- */
elFileInput.addEventListener('change', () => {
  const file = elFileInput.files && elFileInput.files[0];
  elBtnFileEncode.disabled = !file;
  if (!file) {
    elFileResultWrap.hidden = true;
    showStatus(elFileStatus, '');
    return;
  }
  // 选择即做超限拦截预检（对应 ADR-0002：以源文件 size 判定）
  const limitRes = checkSizeLimit(file);
  if (!limitRes.ok) {
    elBtnFileEncode.disabled = true;
    elFileResultWrap.hidden = true;
    setError(elFileStatus, limitRes.error);
  } else {
    elBtnFileEncode.disabled = false;
    showStatus(elFileStatus, `已选择：${file.name}（${(file.size / 1024).toFixed(1)} KB）。`);
  }
});

elBtnFileEncode.addEventListener('click', async () => {
  const file = elFileInput.files && elFileInput.files[0];
  if (!file) return;

  const limitRes = checkSizeLimit(file);
  if (!limitRes.ok) {
    setError(elFileStatus, limitRes.error);
    return;
  }

  setSuccess(elFileStatus, '正在本地读取文件…');
  const res = await readAsBase64(file);
  if (!res.ok) {
    elFileResultWrap.hidden = true;
    setError(elFileStatus, res.error);
    return;
  }

  lastFileDataUrl = res.value;
  lastFileMime = file.type || 'application/octet-stream';
  lastFileName = file.name;
  elFileOutput.value = res.value;
  elFileResultWrap.hidden = false;
  setSuccess(elFileStatus, `转换完成（本地内存操作，未上传）。文件大小 ${(file.size / 1024).toFixed(1)} KB。`);
});

elBtnFileCopy.addEventListener('click', async () => {
  if (!lastFileDataUrl) return;
  const ok = await copyText(lastFileDataUrl);
  if (ok) setSuccess(elFileStatus, '已复制文件 Base64 数据。');
  else setError(elFileStatus, '复制失败，请手动选择复制。');
});

elBtnFileDownload.addEventListener('click', () => {
  if (!lastFileDataUrl) {
    setError(elFileStatus, '没有可下载的文件数据。');
    return;
  }
  const res = base64ToDownload(lastFileDataUrl, { mime: lastFileMime, name: lastFileName });
  if (!res.ok) {
    setError(elFileStatus, res.error);
    return;
  }
  if (res.url) {
    const a = document.createElement('a');
    a.href = res.url;
    a.download = res.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setSuccess(elFileStatus, `已触发下载：${res.name}`);
  } else {
    setError(elFileStatus, '当前浏览器不支持 Blob 下载。');
  }
});

/* 键盘快捷：Ctrl/Cmd+Enter 触发编码 */
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    const active = document.activeElement;
    if (active === elInput) {
      e.preventDefault();
      doEncode();
    } else if (active === elBatchInput) {
      e.preventDefault();
      runBatch('encode');
    }
  }
});
