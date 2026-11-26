/**
 * core.ts — 统一导出 API（供 UI 与 Node 单测复用）。
 */

export * as b64 from './codec/base64.ts';
export * as charset from './codec/charset.ts';
export * as text from './codec/text.ts';
export * as batch from './codec/batch.ts';
export * as file from './codec/file.ts';

// 也提供扁平命名，便于直接 import { encodeBytes } from './core.ts'
export { encodeBytes, decodeBytes, type B64Opts } from './codec/base64.ts';
export {
  encodeStringToBytes,
  decodeBytesToString,
  normalizeCharset,
  CHARSETS,
  type Charset,
  type DecodeResult,
  type EncodeResult,
} from './codec/charset.ts';
export {
  encode,
  decode,
  type TextResult,
} from './codec/text.ts';
export {
  process,
  type BatchDir,
  type BatchError,
  type BatchResult,
} from './codec/batch.ts';
export {
  readAsBase64,
  base64ToDownload,
  checkSizeLimit,
  MAX_BYTES,
  type CheckSizeOpts,
  type CheckSizeResult,
  type FileReadResult,
  type DownloadOpts,
  type DownloadResult,
} from './codec/file.ts';
