/**
 * file.ts — 文件 ↔ base64。
 *
 * readAsBase64: 读取文件为 base64（Data URL）。源文件 > limitMB 时**拦截**，
 *              不读取、不计算，返回明确错误提示（依据 ADR-0002：以源文件 size 为判定基准）。
 *
 * base64ToDownload: 由 base64 生成 Blob；浏览器环境下额外返回可下载 URL。
 */

import { decodeBytes } from './base64.ts';

const DEFAULT_LIMIT_MB = 50;
export const MAX_BYTES = 50 * 1024 * 1024;

export interface CheckSizeOpts {
  limitMB?: number;
}

export interface CheckSizeResult {
  ok: boolean;
  error?: string;
  limitMB: number;
}

/** 判定是否超限（纯逻辑，可 Node 单测）。 */
export function checkSizeLimit(
  file: { size: number },
  opts: CheckSizeOpts = {}
): CheckSizeResult {
  const limitMB = opts.limitMB ?? DEFAULT_LIMIT_MB;
  const limitBytes = limitMB * 1024 * 1024;
  const size = file && typeof file.size === 'number' ? file.size : 0;
  if (size > limitBytes) {
    const shownMB = (size / (1024 * 1024)).toFixed(1);
    return {
      ok: false,
      error: `文件超过 ${limitMB}MB 限制（当前 ${shownMB}MB），已被拦截，未做任何处理。请改用更小的文件。`,
      limitMB,
    };
  }
  return { ok: true, limitMB };
}

export type FileReadResult =
  | { ok: true; value: string; limitMB?: number }
  | { ok: false; error: string; limitMB?: number };
/** 读取文件为 base64 Data URL 字符串。 */
export async function readAsBase64(
  file: Blob,
  opts: CheckSizeOpts = {}
): Promise<FileReadResult> {
  if (typeof FileReader === 'undefined') {
    return { ok: false, error: '当前环境不支持文件读取（需浏览器 FileReader）。' };
  }

  const limitRes = checkSizeLimit(file, opts);
  if (!limitRes.ok) {
    // 超限分支必为 { ok: false, error, limitMB }，可安全收窄为 FileReadResult 失败分支。
    return limitRes as FileReadResult;
  }

  try {
    const reader = new FileReader();
    const dataUrl = await new Promise<string | ArrayBuffer | null>((resolve, reject) => {
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error || new Error('读取文件失败'));
      reader.readAsDataURL(file);
    });
    return { ok: true, value: dataUrl as string };
  } catch (err) {
    return { ok: false, error: `读取文件失败：${(err as Error).message}` };
  }
}

export interface DownloadOpts {
  mime?: string;
  name?: string;
}

export type DownloadResult =
  | {
      ok: true;
      bytes: Uint8Array;
      blob?: Blob;
      url?: string;
      mime: string;
      name: string;
    }
  | { ok: false; bytes?: never; url?: never; error: string; name?: string };

/**
 * 由 base64 生成可下载内容。
 * @param base64 纯 base64 数据（无 data: 前缀）或 data URL（data:[<mime>];base64,<data>）
 * @param [opts]
 * @returns {{ok:boolean, bytes?:Uint8Array, blob?:Blob, url?:string, error?:string, name?:string}}
 */
export function base64ToDownload(base64: string, opts: DownloadOpts = {}): DownloadResult {
  try {
    if (typeof base64 !== 'string' || base64.length === 0) {
      return { ok: false, error: '没有可下载的内容（Base64 为空）。' };
    }
    const mime = opts.mime || 'application/octet-stream';
    const name = opts.name || 'base64-download.bin';

    let binary = base64;
    let inferredMime = mime;
    if (base64.startsWith('data:')) {
      const comma = base64.indexOf(',');
      if (comma < 0) return { ok: false, error: 'data URL 格式非法。' };
      inferredMime = base64.slice(5, base64.indexOf(';') > -1 ? base64.indexOf(';') : comma);
      binary = base64.slice(comma + 1);
    }

    const bytes = decodeBytes(binary, { urlSafe: true });
    const result: DownloadResult = {
      ok: true,
      bytes,
      mime: inferredMime || mime,
      name,
    };

    // 浏览器环境才构造 Blob / URL
    if (typeof Blob !== 'undefined') {
      // decodeBytes 返回 Uint8Array<ArrayBufferLike>；BlobPart 需要 ArrayBufferView<ArrayBuffer>，
      // 运行时字节内容相同，此处仅作类型断言。
      const blob = new Blob([bytes as BlobPart], { type: result.mime });
      result.blob = blob;
      if (typeof URL !== 'undefined' && URL.createObjectURL) {
        result.url = URL.createObjectURL(blob);
      }
    }
    return result;
  } catch (err) {
    return { ok: false, error: `生成下载失败：${(err as Error).message}` };
  }
}
