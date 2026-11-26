/**
 * gen-gb18030-table.js — 一次性本地生成 GB18030 编码表（Unicode 码点 → GB18030 字节）。
 *
 * 原理：
 *   - GB18030 的"解码"由 Node/浏览器原生 TextDecoder('gb18030') 提供，它是权威的字节→Unicode 映射。
 *   - 本脚本反向利用它作为"预言机"：遍历全部 2 字节与 4 字节 GB18030 序列，逐个解码出字符，
 *     从而得到 Unicode 码点 → 字节 的精确映射。这是确定性、可自证正确（后续单测用原生解码往返校验）的本地生成，
 *     不依赖任何网络与第三方数据，数据不出域。
 *
 * 覆盖范围（"精简表"，对齐 ADR-0001）：目标只是覆盖常用 CJK 与 GBK 常用区——
 *   - ASCII（0x00–0x7F）
 *   - 常用全角/半角符号与标点（GBK 特有西文区 + U+3000 段 + U+FF00 段 + 常用连接符 U+2010 段）
 *   - CJK 统一表意文字基本区 U+4E00–U+9FFF（含 GB2312 一二级汉字）
 * 范围外冷僻字/扩展区 → 不入表，编码时如实返回错误（不静默乱码）。
 *
 * 运行：node scripts/gen-gb18030-table.js
 * 输出：src/codec/gb18030-table.js（纯静态 ES 模块，导出 MAP_CHAR_TO_GBK：{ charCode: hexBytes }）
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const decoder = new TextDecoder('gb18030');

// 目标 Unicode 码点范围（含端点）
const TARGET_RANGES = [
  [0x0000, 0x007f], // ASCII
  // GBK 特有西文/标点（常用）
  [0x00a4, 0x00a4], [0x00a7, 0x00a7], [0x00a8, 0x00a8], [0x00aa, 0x00aa],
  [0x00ad, 0x00ad], [0x00b0, 0x00b0], [0x00b1, 0x00b1], [0x00b7, 0x00b7],
  [0x00d7, 0x00d7], [0x00f7, 0x00f7], [0x00c0, 0x00c8], [0x00ca, 0x00d6],
  [0x00d8, 0x00df], [0x00e0, 0x00f6], [0x00f8, 0x00ff], [0x00a1, 0x00a3],
  [0x00a5, 0x00a6], [0x00a9, 0x00a9], [0x00ab, 0x00ac], [0x00ae, 0x00af],
  // 常用连接/引号/破折号
  [0x2014, 0x2016], [0x2018, 0x2019], [0x201a, 0x201a], [0x201c, 0x201d],
  [0x201e, 0x201e], [0x2020, 0x2021], [0x2023, 0x2023], [0x2025, 0x2026],
  [0x2030, 0x2030], [0x2032, 0x2033], [0x2035, 0x2035],
  // CJK 标点与符号
  [0x3001, 0x3003], [0x3005, 0x3007], [0x3008, 0x300f], [0x3010, 0x3011],
  [0x3014, 0x3015], [0x301a, 0x301b], [0x301d, 0x301e], [0x3021, 0x3029],
  [0x303e, 0x303f], [0x3000, 0x3000],
  // CJK 统一表意文字基本区（常用汉字全量）
  [0x4e00, 0x9fff],
  // 全角形式
  [0xff01, 0xff5e], [0xff5f, 0xff60], [0xff64, 0xff65], [0xffe0, 0xffe4],
  [0xffe5, 0xffe5], [0xffe8, 0xffee],
];

function inTarget(cp) {
  if (cp < 0) return false;
  for (const [lo, hi] of TARGET_RANGES) {
    if (cp >= lo && cp <= hi) return true;
  }
  return false;
}

/** 把 6 字节判定为合法单字符？这里仅用于确认解码结果是一个字符。 */
function decodeSeq(bytes) {
  const out = decoder.decode(new Uint8Array(bytes), { stream: false });
  // GB18030 中每个合法序列解码为恰好一个码点（排除代理区与替换符）
  const cps = Array.from(out);
  if (cps.length !== 1) return null;
  const cp = cps[0].codePointAt(0);
  if (cp === 0xfffd) return null; // 非法序列 → 替换符，跳过
  if (cp >= 0xd800 && cp <= 0xdfff) return null;
  return cp;
}

function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function main() {
  const map = new Map(); // charCode(decimal) -> hexBytes

  // 2 字节区：b1 0x81–0xFE，b2 0x40–0xFE（不含 0x7F）
  for (let b1 = 0x81; b1 <= 0xfe; b1++) {
    for (let b2 = 0x40; b2 <= 0xfe; b2++) {
      if (b2 === 0x7f) continue;
      const cp = decodeSeq([b1, b2]);
      if (cp !== null && inTarget(cp)) {
        map.set(cp, toHex([b1, b2]));
      }
    }
  }

  // 4 字节区：b1 0x81–0xFE，b2 0x30–0x39，b3 0x81–0xFE，b4 0x30–0x39
  for (let b1 = 0x81; b1 <= 0xfe; b1++) {
    for (let b2 = 0x30; b2 <= 0x39; b2++) {
      for (let b3 = 0x81; b3 <= 0xfe; b3++) {
        for (let b4 = 0x30; b4 <= 0x39; b4++) {
          const cp = decodeSeq([b1, b2, b3, b4]);
          if (cp !== null && inTarget(cp)) {
            map.set(cp, toHex([b1, b2, b3, b4]));
          }
        }
      }
    }
  }

  // ASCII 单字节区直接补齐（0x00–0x7F → 同值字节）
  for (let cp = 0x00; cp <= 0x7f; cp++) {
    map.set(cp, toHex([cp]));
  }

  // 检查关键样本
  const samples = { '\u4e2d': 'd6d0', '\u6587': 'cec4', '\u4f60': 'c4e3', '\u597d': 'bac3' };
  let allHit = true;
  for (const [ch, expect] of Object.entries(samples)) {
    const got = map.get(ch.codePointAt(0));
    const hit = got === expect;
    if (!hit) allHit = false;
    console.log(`sample ${JSON.stringify(ch)} → ${got} (expect ${expect}) ${hit ? 'OK' : 'MISMATCH'}`);
  }

  // 排序后序列化
  const entries = [...map.entries()].sort((a, b) => a[0] - b[0]);
  const lines = entries.map(([cp, hex]) => `  ${cp}: '${hex}',`);
  const body = `/**\n * gb18030-table.js — 内置精简 GB18030 编码表（Unicode 码点 → GB18030 字节）。\n * 由 scripts/gen-gb18030-table.js 本地生成（用原生 TextDecoder('gb18030') 作预言机，逐字节反推），\n * 确定性、无网络、数据不出域。覆盖 ASCII + 常用标点 + CJK 基本区。\n */\nexport const MAP_CHAR_TO_GBK = {\n${lines.join('\n')}\n};\n`;

  const outFile = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '..',
    'src',
    'codec',
    'gb18030-table.js',
  );
  writeFileSync(outFile, body, 'utf8');
  console.log(`\n生成完成：${entries.length} 条 → ${outFile}`);
  console.log(`样本命中：${allHit ? '全部通过' : '存在失败！'}`);
}

main();
