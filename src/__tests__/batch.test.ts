import { test } from 'node:test';
import assert from 'node:assert/strict';
import { process } from '../codec/batch.js';
import * as batch from '../codec/batch.js';
import { encode as _enc } from '../codec/text.js';

// 类型收窄辅助：断言结果并收窄为成功分支（仅类型层，不影响运行时断言语义）。
function expectOk<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: true }> {
  assert.equal(r.ok, true, r.error);
  return r as Extract<T, { ok: true }>;
}

// 复用 text.encode 做期望值
function batch_encode(s: string): string {
  return expectOk(_enc(s, 'utf-8')).value;
}

test('B3: 批量逐行编码 — 每行独立、一一对应', () => {
  const lines = ['hello', '世界', 'base64', '本地优先'];
  const res = process(lines, 'encode', 'utf-8');
  assert.equal(res.ok, true);
  assert.equal(res.lines.length, lines.length);
  for (let i = 0; i < lines.length; i++) {
    assert.equal(res.lines[i], batch_encode(lines[i]), `第 ${i} 行不一致`);
  }
});

test('B3: 批量逐行解码 — 一一对应还原原文', () => {
  const lines = ['hello', '世界', 'base64', '本地优先'];
  const encLines = lines.map((s) => expectOk(_enc(s, 'utf-8')).value);
  const res = process(encLines, 'decode', 'utf-8');
  assert.equal(res.ok, true);
  assert.deepEqual(res.lines, lines);
});

test('B3: 混合成功/失败行 — 成功行保留、错误逐行收集', () => {
  // 'aGVsbG8='=hello, 'd29ybGQ='=world；中间为非法 base64
  const lines = ['aGVsbG8=', '!!!bad!!!', 'd29ybGQ='];
  const res = process(lines, 'decode', 'utf-8');
  assert.equal(res.ok, false, '存在坏行应整体 ok=false');
  assert.equal(res.lines.length, 3);
  assert.equal(res.lines[0], 'hello');
  assert.equal(res.lines[2], 'world');
  assert.equal(res.lines[1], ''); // 失败行输出空串
  assert.equal(res.errors!.length, 1);
  assert.equal(res.errors![0].line, 2);
});

test('B3: 支持传入含换行的字符串自动拆分', () => {
  const res = process('a\nb\nc', 'encode', 'utf-8');
  assert.equal(res.ok, true);
  assert.equal(res.lines.length, 3);
});

test('B3: GBK 批量往返', () => {
  const lines = ['中文', '批量', '测试'];
  const enc = process(lines, 'encode', 'gbk');
  assert.equal(enc.ok, true, JSON.stringify(enc.errors));
  const dec = process(enc.lines, 'decode', 'gbk');
  assert.equal(dec.ok, true, JSON.stringify(dec.errors));
  assert.deepEqual(dec.lines, lines);
});

test('导出 API 形态', () => {
  assert.equal(typeof batch.process, 'function');
});
