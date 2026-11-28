// 家计簿的交卷程序（Node 22，只用标准库）：把 app/ 和 screenshots/
// 从仓库复制到 /output，再用随附的 make.fun 库写出 /output/dossier.json，
// 那是评委读到的摘要（截图、首屏文件、源码）。
// 在评分器之外，用 MAKEFUN_OUTPUT_DIR 代替 /output：
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// 先把站点整个搬过去，再把截图搬过去，最后才写摘要——
// 摘要就是从搬过去的这两份东西里算出来的。
mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// 评分器的上限（写在规则的 gate.json 里）：正文最多 160 KiB；
// 截图最多 4 张、每张 256 KiB；app/ 最多 993 个文件、16 MiB。
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
