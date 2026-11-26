import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encode, decode } from '../codec/text.js';
import * as text from '../codec/text.js';

// 类型收窄辅助：断言结果并收窄为成功/失败分支（仅类型层，不影响运行时断言语义）。
function expectOk<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: true }> {
  assert.equal(r.ok, true, r.error);
  return r as Extract<T, { ok: true }>;
}
function expectErr<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: false }> {
  assert.equal(r.ok, false, r.error);
  return r as Extract<T, { ok: false }>;
}

test('B1: 文本往返 — UTF-8（原文→encode→decode→原文逐字符相等）', () => {
  const original = '你好，世界！Hello Base64 UTF-8 测试。🚀 Tailwind 中文 123';
  const enc = expectOk(encode(original, 'utf-8'));
  const dec = expectOk(decode(enc.value, 'utf-8'));
  assert.strictEqual(dec.value, original);
  // 逐字符相等
  assert.equal(dec.value.length, original.length);
  for (let i = 0; i < original.length; i++) {
    assert.equal(dec.value[i], original[i], `第 ${i} 个字符不一致`);
  }
});

test('B1: 文本往返 — GBK（原文→encode→decode→原文逐字符相等）', () => {
  const original = '中文编码 GBK 往返，本地优先，零上传，安全隐私。制度体系 123！';
  const enc = expectOk(encode(original, 'gbk'));
  const dec = expectOk(decode(enc.value, 'gbk'));
  assert.strictEqual(dec.value, original);
  for (let i = 0; i < original.length; i++) {
    assert.equal(dec.value[i], original[i], `第 ${i} 个字符不一致`);
  }
});

test('B1: UTF-8 urlSafe 往返同样一致', () => {
  const original = 'URL-safe 测试 +/=-_. 世界';
  const enc = expectOk(encode(original, 'utf-8', { urlSafe: true }));
  const dec = expectOk(decode(enc.value, 'utf-8', { urlSafe: true }));
  assert.equal(dec.value, original);
});

test('encode 返回 { ok: true, value }；decode 返回 { ok: true, value }', () => {
  const enc = encode('abc', 'utf-8');
  assert.deepEqual(Object.keys(enc).sort(), ['charset', 'ok', 'value']);
  const dec = expectOk(decode(expectOk(enc).value, 'utf-8'));
  assert.equal(dec.value, 'abc');
});

test('decode 非法输入返回 { ok: false, error }', () => {
  const dec = expectErr(decode('!!!not-base64!!!', 'utf-8'));
  assert.ok(dec.error);
});

test('encode 非法字符集返回错误', () => {
  const enc = expectErr(encode('abc', 'latin1' as 'utf-8'));
  assert.equal(enc.ok, false);
});

test('导出 API 形态', () => {
  assert.equal(typeof text.encode, 'function');
  assert.equal(typeof text.decode, 'function');
});
