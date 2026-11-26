// 数观中国 — 中国国家统计数据站（make.fun 参赛作品）。
// Node 22，只用标准库：把本仓库的 app/ 与 screenshots/ 原样拷到 /output，
// 再用 vendor/makefun-frontend.ts 写出 /output/dossier.json（评委读的摘要）。
// vendor/makefun-frontend.ts 是 kit 原样复制的文件，不要改动。
// 在评分器之外，用 MAKEFUN_OUTPUT_DIR 代替 /output：
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// 评分器的上限（见 kit 的 RULES.txt）：截图最多 4 张、每张不超 256 KiB；
// app/ 最多 993 个文件与目录、总计不超 16 MiB；dossier 正文不超 160 KiB。
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
