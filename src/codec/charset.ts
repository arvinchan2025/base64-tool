/**
 * charset.ts — UTF-8 / GBK(GB18030) / ASCII 字符集封装。
 *
 * 解码：全部用原生 TextDecoder（utf-8 / gb18030）。
 * 编码：UTF-8 / ASCII 用原生 TextEncoder；
 *       GBK 编码用内置精简 GB18030 编码表（gb18030-table.ts），
 *       表覆盖常用 CJK 与 GBK 常用区；范围外冷僻字如实返回 null（由调用方转错误），不静默乱码。
 *
 * 纯 ES Module，无外部依赖，浏览器与 Node 复用。
 */

import { MAP_CHAR_TO_GBK } from './gb18030-table.ts';

export type Charset = 'utf-8' | 'gbk' | 'ascii';

export const CHARSETS: Charset[] = ['utf-8', 'gbk', 'ascii'];

type CharsetName = Charset | (string & Record<never, never>);

export type DecodeResult =
  | { ok: true; value: string; bytes: Uint8Array }
  | { ok: false; error: string };

export type EncodeResult =
  | { ok: true; value: Uint8Array }
  | { ok: false; error: string };

/** 归一化字符集名，非法返回 null */
export function normalizeCharset(name: unknown): Charset | null {
  if (typeof name !== 'string') return null;
  const n = name.toLowerCase().replace(/[_-]/g, '');
  if (n === 'utf8' || n === 'utf') return 'utf-8';
  if (n === 'gbk' || n === 'gb18030' || n === 'gb2312' || n === 'gb') return 'gbk';
  if (n === 'ascii' || n === 'usascii' || n === 'us') return 'ascii';
  return null;
}

function decoderFor(charset: Charset): TextDecoder {
  switch (charset) {
    case 'utf-8':
      return new TextDecoder('utf-8', { fatal: true });
    case 'gbk':
      return new TextDecoder('gb18030', { fatal: true });
    case 'ascii':
      return new TextDecoder('ascii', { fatal: true });
    default:
      throw new Error(`charset.ts: 未知字符集 "${charset}"`);
  }
}

/**
 * 解码字节为字符串。
 * @param bytes 输入字节
 * @param charset 'utf-8'|'gbk'|'ascii'
 * @returns 解码结果（{ ok, value?, error? }）
 */
export function decodeBytesToString(bytes: Uint8Array, charset: CharsetName): DecodeResult {
  if (!(bytes instanceof Uint8Array)) {
    return { ok: false, error: '输入必须是字节数组（Uint8Array）' };
  }
  const cs = normalizeCharset(charset);
  if (!cs) {
    return { ok: false, error: `不支持的字符集：${charset}` };
  }
  try {
    const decoder = decoderFor(cs);
    const value = decoder.decode(bytes);
    return { ok: true, value, bytes };
  } catch (err) {
    return { ok: false, error: `按 ${cs} 解码失败：${(err as Error).message}` };
  }
}

/**
 * 编码字符串为字节。
 * @param str 输入字符串
 * @param charset 'utf-8'|'gbk'|'ascii'
 * @returns 编码结果（{ ok, value?, error? }）
 */
export function encodeStringToBytes(str: string, charset: CharsetName): EncodeResult {
  if (typeof str !== 'string') {
    return { ok: false, error: '输入必须是字符串' };
  }
  const cs = normalizeCharset(charset);
  if (!cs) {
    return { ok: false, error: `不支持的字符集：${charset}` };
  }

  if (cs === 'utf-8') {
    return { ok: true, value: new TextEncoder().encode(str) };
  }

  if (cs === 'ascii') {
    const bytes = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code > 0x7f) {
        return {
          ok: false,
          error: `ASCII 不含字符“${str[i]}”（U+${code.toString(16).toUpperCase()}）；请改用 UTF-8 或 GBK`,
        };
      }
      bytes[i] = code;
    }
    return { ok: true, value: bytes };
  }

  // GBK：用内置编码表逐字符编码
  const chunks: number[][] = [];
  for (const ch of str) {
    const cp = ch.codePointAt(0)!;
    const hex = MAP_CHAR_TO_GBK[cp];
    if (hex === undefined) {
      return {
        ok: false,
        error: `字符“${ch}”（U+${cp.toString(16).toUpperCase()}）超出内置 GBK 编码表范围，GBK 无法表示此冷僻字`,
      };
    }
    const bytes = hex.match(/../g)!.map((h) => parseInt(h, 16));
    chunks.push(bytes);
  }
  const total = chunks.reduce((n, b) => n + b.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const b of chunks) {
    out.set(b, pos);
    pos += b.length;
  }
  return { ok: true, value: out };
}
