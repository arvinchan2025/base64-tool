import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encodeBytes, decodeBytes } from '../codec/base64.js';
import * as b64 from '../codec/base64.js';

test('B4: 标准 base64 往返（Uint8Array ↔ string）', () => {
  for (const bytes of [
    new Uint8Array([]),
    new Uint8Array([0]),
    new Uint8Array([1, 2, 3]),
    new TextEncoder().encode('Hello, 世界!'),
    new Uint8Array(Array.from({ length: 300 }, (_, i) => i % 256)),
  ]) {
    const s = encodeBytes(bytes);
    const back = decodeBytes(s);
    assert.deepEqual(back, bytes, `往返不一致 for len=${bytes.length}`);
  }
});

test('B4: urlSafe 模式输出仅含 A-Za-z0-9-_（含 + / = 载荷）', () => {
  // 载荷构造：制造出 +、/、= 的字节。字节 fc(7c)等可触发 + /。
  const bytes = Uint8Array.of(
    0xfb, 0xff, 0xbf, // 触发 +/=
    0x3c, 0x3e, 0x7c,
    0x00, 0x00, 0x00,
    0xff, 0xff, 0xff,
  );
  const std = encodeBytes(bytes, { urlSafe: false });
  const url = encodeBytes(bytes, { urlSafe: true });

  // urlSafe 输出只允许 url 安全字符
  assert.match(url, /^[A-Za-z0-9_-]+$/, 'urlSafe 输出含非法字符');
  assert.ok(std.includes('+') || std.includes('/') || std.includes('='),
    '标准输出应至少含一个 + 或 / 或 =，用于证明载荷确实触发');
  assert.ok(!url.includes('='), 'urlSafe 不应含 =');

  // 往返一致
  const back = decodeBytes(url, { urlSafe: true });
  assert.deepEqual(back, bytes, 'urlSafe 往返不一致');
});

test('B4: urlSafe 与标准相互解码兼容', () => {
  const bytes = Uint8Array.of(0xfb, 0xff, 0xbf, 0x12, 0x34, 0x56);
  const std = encodeBytes(bytes, { urlSafe: false });
  const url = encodeBytes(bytes, { urlSafe: true });

  // 用标准解码器解 urlSafe 结果也应一致（容错填充）
  assert.deepEqual(decodeBytes(url), bytes);
  assert.deepEqual(decodeBytes(std), bytes);
});

test('B4: 已知向量校验（标准 base64）', () => {
  // RFC 4648 test vectors
  assert.equal(encodeBytes(new TextEncoder().encode('f')), 'Zg==');
  assert.equal(encodeBytes(new TextEncoder().encode('fo')), 'Zm8=');
  assert.equal(encodeBytes(new TextEncoder().encode('foo')), 'Zm9v');
  assert.equal(encodeBytes(new TextEncoder().encode('foob')), 'Zm9vYg==');
  assert.equal(encodeBytes(new TextEncoder().encode('fooba')), 'Zm9vYmE=');
  assert.equal(encodeBytes(new TextEncoder().encode('foobar')), 'Zm9vYmFy');
  assert.equal(encodeBytes(new Uint8Array([0xfb, 0xff, 0xbf])), '+/+/');
});

test('B4: urlSafe 已知向量（RFC 4648 §5）', () => {
  assert.equal(encodeBytes(new Uint8Array([0xfb, 0xff, 0xbf]), { urlSafe: true }), '-_-_');
});

test('decodeBytes: 容忍缺失填充与空白', () => {
  assert.deepEqual(decodeBytes('Zg'), new TextEncoder().encode('f'));
  assert.deepEqual(decodeBytes('Zm 9v'), new TextEncoder().encode('foo'));
});

test('decodeBytes: 非法输入抛错', () => {
  assert.throws(() => decodeBytes('!!!!'));
  assert.throws(() => decodeBytes('a')); // 长度%4==1
  assert.throws(() => decodeBytes('ab&&&')); // 含非法字符 &
  assert.throws(() => decodeBytes(123 as unknown as string));
});

test('导出 API 形态', () => {
  assert.equal(typeof b64.encodeBytes, 'function');
  assert.equal(typeof b64.decodeBytes, 'function');
});
