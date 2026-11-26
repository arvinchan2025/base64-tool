/**
 * run-tests.mjs — Node 单测运行器（源码为 TypeScript）。
 *
 * Node 20 的 --test 目录发现默认只匹配 *.test.js，不会自动发现 *.test.ts；
 * 且在 Windows 上 shell 不会展开 *.test.ts glob。因此这里用 fs 显式枚举
 * src/__tests__/ 下所有 *.test.ts，再交给 node --import tsx --test 运行，
 * 并透传退出码，保证 npm test 在任意平台可复现。
 */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const dir = join(process.cwd(), 'src', '__tests__');
const files = readdirSync(dir)
  .filter((f) => /\.test\.ts$/.test(f))
  .sort()
  .map((f) => join(dir, f));

if (files.length === 0) {
  console.error(`未在 ${dir} 找到 *.test.ts 测试文件`);
  process.exit(1);
}

const args = ['--import', 'tsx', '--test', ...files];
const child = spawnSync(process.execPath, args, { stdio: 'inherit' });

if (child.error) {
  console.error(child.error);
  process.exit(1);
}
process.exit(child.status ?? 1);
