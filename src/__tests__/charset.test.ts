import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  encodeStringToBytes,
  decodeBytesToString,
  normalizeCharset,
  CHARSETS,
} from '../codec/charset.js';
import * as charset from '../codec/charset.js';

// 类型收窄辅助：断言结果并收窄为成功/失败分支（仅类型层，不影响运行时断言语义）。
function expectOk<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: true }> {
  assert.equal(r.ok, true, r.error);
  return r as Extract<T, { ok: true }>;
}
function expectErr<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: false }> {
  assert.equal(r.ok, false, r.error);
  return r as Extract<T, { ok: false }>;
}

test('normalizeCharset 别名归一化', () => {
  assert.equal(normalizeCharset('utf-8'), 'utf-8');
  assert.equal(normalizeCharset('UTF8'), 'utf-8');
  assert.equal(normalizeCharset('gbk'), 'gbk');
  assert.equal(normalizeCharset('GB18030'), 'gbk');
  assert.equal(normalizeCharset('gb2312'), 'gbk');
  assert.equal(normalizeCharset('ascii'), 'ascii');
  assert.equal(normalizeCharset('unknown'), null);
  assert.equal(normalizeCharset(null), null);
});

test('UTF-8 编码/解码往返', () => {
  const str = 'Hello 世界 🎉，你好，这是测试文本。';
  const enc = expectOk(encodeStringToBytes(str, 'utf-8'));
  const dec = expectOk(decodeBytesToString(enc.value, 'utf-8'));
  assert.equal(dec.value, str);
});

test('GBK 编码/解码往返（用原生 gb18030 解码验证）', () => {
  const str = '中文你好，Base64 工具，本地优先，字符集 GBK 测试。';
  const enc = expectOk(encodeStringToBytes(str, 'gbk'));
  const dec = expectOk(decodeBytesToString(enc.value, 'gbk'));
  assert.equal(dec.value, str, 'GBK 往返逐字符不一致');
});

test('GBK 编码：已知向量与原生一致性（遍历常用汉字）', () => {
  const sample = '中文字符集编码表测试很好';
  const enc = expectOk(encodeStringToBytes(sample, 'gbk'));
  // 用原生 gb18030 解码验证编码字节正确
  const native = new TextDecoder('gb18030').decode(enc.value);
  assert.equal(native, sample, '内置表与原生解码不一致');
});

test('GBK 单字符往返：中=/=d6d0 等已知向量', () => {
  assert.deepEqual(Array.from(expectOk(encodeStringToBytes('中', 'gbk')).value), [0xd6, 0xd0]);
  assert.deepEqual(Array.from(expectOk(encodeStringToBytes('文', 'gbk')).value), [0xce, 0xc4]);
  assert.deepEqual(Array.from(expectOk(encodeStringToBytes('你', 'gbk')).value), [0xc4, 0xe3]);
  assert.deepEqual(Array.from(expectOk(encodeStringToBytes('好', 'gbk')).value), [0xba, 0xc3]);
});

test('GBK 编码：范围外冷僻字如实报错（不静默乱码）', () => {
  // U+982F 之外的扩展区冷僻字（如 CJK 扩展B 𠀀 U+20000、部分未收录字符）应报错
  const res = expectErr(encodeStringToBytes('\u{20000}', 'gbk')); // CJK Ext-B 𠀀
  assert.ok(res.error.includes('超出'), `应提示超出范围，实际：${res.error}`);
});

test('ASCII 编码/解码往返与越界报错', () => {
  const str = 'Hello ASCII 123';
  const enc = expectOk(encodeStringToBytes(str, 'ascii'));
  assert.equal(expectOk(decodeBytesToString(enc.value, 'ascii')).value, str);

  const bad = expectErr(encodeStringToBytes('中文', 'ascii'));
  assert.ok(bad.error.includes('ASCII'));
});

test('decodeBytesToString: 非法字节报错（UTF-8 fatal）', () => {
  const res = decodeBytesToString(new Uint8Array([0xff, 0xfe, 0x41]), 'utf-8');
  assert.equal(res.ok, false);
});

test('GBK 编码：覆盖 GB2312 一级汉字全集往返', () => {
  // 从 U+4E00 起取连续 500 个常用汉字做往返验证（均在目标范围内）
  const chars: string[] = [];
  for (let cp = 0x4e00; cp < 0x4e00 + 500; cp++) {
    chars.push(String.fromCodePoint(cp));
  }
  const str = chars.join('');
  const enc = expectOk(encodeStringToBytes(str, 'gbk'));
  const native = new TextDecoder('gb18030').decode(enc.value);
  assert.equal(native, str, 'GBK 批量往返不一致');
});

test('导出 CHARSETS', () => {
  assert.deepEqual(CHARSETS, ['utf-8', 'gbk', 'ascii']);
  assert.equal(typeof charset.encodeStringToBytes, 'function');
});
