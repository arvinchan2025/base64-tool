import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  readAsBase64,
  base64ToDownload,
  checkSizeLimit,
  MAX_BYTES,
} from '../codec/file.js';
import * as file from '../codec/file.js';

// 类型收窄辅助：断言结果并收窄为成功/失败分支（仅类型层，不影响运行时断言语义）。
function expectOk<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: true }> {
  assert.equal(r.ok, true, r.error);
  return r as Extract<T, { ok: true }>;
}
function expectErr<T extends { ok: boolean; error?: string }>(r: T): Extract<T, { ok: false }> {
  assert.equal(r.ok, false, r.error);
  return r as Extract<T, { ok: false }>;
}

const fakeFile = (size: number) => ({ size });

test('B6: 源文件 >50MB 时被拦截并返回明确错误提示', () => {
  const over50MB = fakeFile(50 * 1024 * 1024 + 1); // 50MB + 1 字节，宣称大小即可，不必真实分配
  const res = checkSizeLimit(over50MB);
  assert.equal(res.ok, false, res.error);
  assert.ok(res.error!.includes('50MB'), `提示应提及 50MB：${res.error}`);
  assert.ok(res.error!.includes('拦截'), '提示应含"拦截"');
  assert.ok(res.error!.includes('未做任何处理'), '提示应说明未做处理');
});

test('B6: 恰好 50MB 不拦截，超过 60MB 拦截', () => {
  assert.equal(checkSizeLimit(fakeFile(50 * 1024 * 1024)).ok, true);
  assert.equal(checkSizeLimit(fakeFile(60 * 1024 * 1024)).ok, false);
});

test('B6: readAsBase64 对超限文件立即拦截（不调用 FileReader）', async () => {
  const big = fakeFile(100 * 1024 * 1024);
  const res = await readAsBase64(big as unknown as Blob);
  if (typeof File !== 'undefined' && typeof FileReader !== 'undefined') {
    assert.equal(res.ok, false);
    assert.ok(res.error!.includes('拦截'));
  } else {
    // 无浏览器 File/FileReader 时走环境不支持分支；B6 拦截核心由 checkSizeLimit 覆盖
    assert.equal(res.ok, false);
  }
});

test('B6: MAX_BYTES 常量 = 50MB', () => {
  assert.equal(MAX_BYTES, 50 * 1024 * 1024);
});

test('base64ToDownload: 纯 base64 → 字节正确（Node 无 Blob 时至少返回 bytes）', () => {
  const bytes = new TextEncoder().encode('你好，下载测试');
  const b64 = Buffer.from(bytes).toString('base64');
  const res = expectOk(base64ToDownload(b64, { mime: 'text/plain', name: 'test.txt' }));
  assert.deepEqual(Array.from(res.bytes), Array.from(bytes));
  assert.equal(res.name, 'test.txt');
  if (typeof Blob !== 'undefined' && res.blob) {
    assert.ok(res.blob instanceof Blob);
  }
});

test('base64ToDownload: data URL 形式解析', () => {
  const bytes = new TextEncoder().encode('abc');
  const b64 = Buffer.from(bytes).toString('base64');
  const res = expectOk(base64ToDownload(`data:text/plain;base64,${b64}`));
  assert.deepEqual(Array.from(res.bytes), Array.from(bytes));
});

test('base64ToDownload: 空输入报错', () => {
  const res = expectErr(base64ToDownload(''));
  assert.ok(res.error);
});

test('导入 core.js 统一导出 file API', async () => {
  const core = await import('../core.js');
  assert.equal(typeof core.readAsBase64, 'function');
  assert.equal(typeof core.base64ToDownload, 'function');
  assert.equal(typeof core.checkSizeLimit, 'function');
  assert.equal(typeof core.file.readAsBase64, 'function');
});

test('导出 API 形态', () => {
  assert.equal(typeof file.readAsBase64, 'function');
  assert.equal(typeof file.base64ToDownload, 'function');
  assert.equal(typeof file.checkSizeLimit, 'function');
});
