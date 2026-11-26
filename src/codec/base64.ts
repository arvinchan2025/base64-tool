/**
 * base64.ts — 标准 base64 / base64url 编解码（Uint8Array ↔ string）。
 *
 * 纯 ES Module，无任何外部依赖，浏览器与 Node 均可复用。
 *
 * URL-safe（base64url）：
 *   - 标准表 `+` → `-`，`/` → `_`
 *   - 去除填充 `=`
 * 解码时自动兼容标准与 URL-safe 两种输入，并容忍缺失的填充。
 */

const B64_ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const B64URL_ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

// 反向查找表：字符 → 6 位索引（覆盖标准 + url-safe）
const REVERSE = new Int16Array(128).fill(-1);
for (let i = 0; i < 64; i++) {
  REVERSE[B64_ALPHABET.charCodeAt(i)] = i;
  REVERSE[B64URL_ALPHABET.charCodeAt(i)] = i;
}

export interface B64Opts {
  urlSafe?: boolean;
}

/**
 * 将字节编码为 base64 字符串。
 * @param bytes 输入字节
 * @param [opts]
 * @returns 编码后的 base64 字符串
 */
export function encodeBytes(bytes: Uint8Array, opts: B64Opts = {}): string {
  const urlSafe = !!opts.urlSafe;
  const alphabet = urlSafe ? B64URL_ALPHABET : B64_ALPHABET;

  const len = bytes.length;
  let out = '';
  let i = 0;

  // 每次处理 3 字节 → 4 字符
  for (; i + 2 < len; i += 3) {
    const n =
      (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
    out +=
      alphabet[(n >> 18) & 63] +
      alphabet[(n >> 12) & 63] +
      alphabet[(n >> 6) & 63] +
      alphabet[n & 63];
  }

  const rem = len - i;
  if (rem === 1) {
    const n = bytes[i] << 16;
    out += alphabet[(n >> 18) & 63] + alphabet[(n >> 12) & 63];
    if (!urlSafe) out += '==';
  } else if (rem === 2) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8);
    out +=
      alphabet[(n >> 18) & 63] +
      alphabet[(n >> 12) & 63] +
      alphabet[(n >> 6) & 63];
    if (!urlSafe) out += '=';
  }

  return out;
}

/**
 * 将 base64 / base64url 字符串解码为字节。
 * @param str 输入字符串（自动兼容标准与 url-safe，容忍缺失填充）
 * @param [opts] urlSafe 仅作输入提示，解码不受限
 * @returns 解码后的字节数组
 * @throws {Error} 输入含非 base64 字符或长度非法时
 */
export function decodeBytes(str: string, opts: B64Opts = {}): Uint8Array {
  if (typeof str !== 'string') {
    throw new TypeError('decodeBytes: 输入必须是字符串');
  }

  // 去除空白与填充
  let s = str.replace(/\s+/g, '');
  if (s.includes('=')) {
    s = s.slice(0, s.indexOf('='));
  }

  if (s.length % 4 === 1) {
    throw new Error('decodeBytes: base64 字符串长度非法');
  }

  const out: number[] = [];
  let buffer = 0;
  let bits = 0;

  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    const v = c < 128 ? REVERSE[c] : -1;
    if (v === -1) {
      throw new Error(`decodeBytes: 非法 base64 字符 "${s[i]}"`);
    }
    buffer = (buffer << 6) | v;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push((buffer >> bits) & 0xff);
    }
  }

  return new Uint8Array(out);
}
