/**
 * text.ts — 文本双向编解码（string ↔ base64）。
 *
 * encode(str, charset) → base64
 * decode(b64, charset) → string
 * 均返回 { ok, value?, error? }，失败不抛异常。
 */

import { encodeBytes, decodeBytes, type B64Opts } from './base64.ts';
import {
  encodeStringToBytes,
  decodeBytesToString,
  normalizeCharset,
  type Charset,
  type DecodeResult,
} from './charset.ts';

export type TextResult =
  | { ok: true; value: string; charset?: Charset | null; bytes?: Uint8Array }
  | { ok: false; error: string };

/**
 * 文本 → base64。
 * @param str 原文
 * @param charset 字符集
 * @param [opts]
 * @returns {{ok:boolean, value?:string, error?:string}}
 */
export function encode(str: string, charset: Charset = 'utf-8', opts: B64Opts = {}): TextResult {
  try {
    const bytesRes = encodeStringToBytes(str, charset);
    if (!bytesRes.ok) return bytesRes;
    const value = encodeBytes(bytesRes.value, { urlSafe: !!opts.urlSafe });
    return { ok: true, value, charset: normalizeCharset(charset) };
  } catch (err) {
    return { ok: false, error: `编码失败：${(err as Error).message}` };
  }
}

/**
 * base64 → 文本。
 * @param b64 base64 内容
 * @param charset 字符集
 * @param [opts]
 * @returns {{ok:boolean, value?:string, error?:string}}
 */
export function decode(b64: string, charset: Charset = 'utf-8', opts: B64Opts = {}): TextResult {
  try {
    if (typeof b64 !== 'string' || b64.length === 0) {
      return { ok: false, error: '请输入要解码的 Base64 内容' };
    }
    const bytes = decodeBytes(b64, { urlSafe: !!opts.urlSafe });
    const strRes = decodeBytesToString(bytes, charset);
    return strRes;
  } catch (err) {
    return { ok: false, error: `解码失败：${(err as Error).message}` };
  }
}
