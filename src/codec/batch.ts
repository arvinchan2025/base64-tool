/**
 * batch.ts — 批量逐行编解码。
 *
 * 每行独立处理、一一对应输出。整批失败标记为 { ok: false }，
 * 但逐行错误会收集进 errors，成功行仍进 lines。
 */

import { encode, decode, type TextResult } from './text.ts';
import { type B64Opts } from './base64.ts';
import { type Charset } from './charset.ts';

export type BatchDir = 'encode' | 'decode';

export interface BatchError {
  line: number;
  msg: string;
}

export type BatchResult = { ok: boolean; lines: string[]; errors?: BatchError[] };

/**
 * @param inputLines 输入行（可为含换行的字符串，会自动拆分）
 * @param dir 方向
 * @param charset 字符集
 * @param [opts]
 * @returns {{ok:boolean, lines?:string[], errors?:{line:number,msg:string}[]}}
 */
export function process(
  inputLines: string | string[],
  dir: BatchDir,
  charset: Charset = 'utf-8',
  opts: B64Opts = {}
): BatchResult {
  const lines = Array.isArray(inputLines)
    ? inputLines
    : (typeof inputLines === 'string' ? inputLines.split(/\r?\n/) : []);

  const out: string[] = [];
  const errors: BatchError[] = [];
  const urlSafe = !!opts.urlSafe;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    // 编辑器对空行直接保留为空字符串，不视作错误
    let res: TextResult;
    if (dir === 'encode') {
      res = encode(raw, charset, { urlSafe });
    } else {
      res = decode(raw, charset, { urlSafe });
    }

    if (res.ok) {
      out.push(res.value);
    } else {
      out.push('');
      errors.push({ line: i + 1, msg: res.error });
    }
  }

  return {
    ok: errors.length === 0,
    lines: out,
    ...(errors.length ? { errors } : {}),
  };
}
