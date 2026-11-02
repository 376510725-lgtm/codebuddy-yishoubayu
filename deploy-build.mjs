import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const cwd = __dirname;

const targets = [
  { key: 'prototypes/management', name: 'management', title: '益寿巴渝 - 管理后台' },
  { key: 'prototypes/yishou-app', name: 'yishou-app', title: '益寿巴渝APP - 原型预览' },
];

const indexTemplate = (title, jsName) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${title}</title>
  <style>
    html, body, #root { min-height: 100%; margin: 0; padding: 0; }
    * { box-sizing: border-box; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="./react.production.min.js"></script>
  <script src="./react-dom.production.min.js"></script>
  <script>
    window.__AXHUB_DEFINE_COMPONENT__ = function(Comp) {
      ReactDOM.render(React.createElement(Comp), document.getElementById('root'));
    };
    window.__AXHUB_FALLBACK__ = function() {
      if (!document.getElementById('root').hasChildNodes() || document.getElementById('root').childElementCount === 0) {
        document.getElementById('root').innerText = '加载失败：组件未正确注册。';
      }
    };
  </script>
  <script src="./${jsName}.js"></script>
  <script>
    window.__AXHUB_FALLBACK__ && window.__AXHUB_FALLBACK__();
  </script>
</body>
</html>
`;

for (const t of targets) {
  console.log(`\n==== 构建 ${t.key} ====\n`);
  execSync('npx vite build', {
    cwd,
    env: { ...process.env, ENTRY_KEY: t.key },
    stdio: 'inherit',
  });

  const srcJs = join(cwd, 'dist', 'prototypes', `${t.name}.js`);
  if (!existsSync(srcJs)) {
    console.error(`构建产物缺失: ${srcJs}`);
    process.exit(1);
  }

  const deployDir = join(cwd, 'deploy', t.name);
  mkdirSync(deployDir, { recursive: true });

  // 写入干净的 index.html（消除历史 git 冲突标记）
  writeFileSync(join(deployDir, 'index.html'), indexTemplate(t.title, t.name), 'utf8');
  console.log(`已写入 index.html`);

  // 复制 JS 产物
  copyFileSync(srcJs, join(deployDir, `${t.name}.js`));
  console.log(`已复制 ${t.name}.js (${(readFileSync(srcJs).length / 1024).toFixed(1)} KB)`);

  // 复制 react 依赖（若缺失，从 .cloudstudio-deploy 兜底）
  const reactSrc = existsSync(join(deployDir, 'react.production.min.js'))
    ? join(deployDir, 'react.production.min.js')
    : join(cwd, '.cloudstudio-deploy', 'react.production.min.js');
  const reactDomSrc = existsSync(join(deployDir, 'react-dom.production.min.js'))
    ? join(deployDir, 'react-dom.production.min.js')
    : join(cwd, '.cloudstudio-deploy', 'react-dom.production.min.js');
  if (existsSync(reactSrc)) copyFileSync(reactSrc, join(deployDir, 'react.production.min.js'));
  if (existsSync(reactDomSrc)) copyFileSync(reactDomSrc, join(deployDir, 'react-dom.production.min.js'));

  // 复制 logo（若源目录存在）
  const logoSrc = join(cwd, 'src', 'prototypes', t.name, 'logo.png');
  if (existsSync(logoSrc)) copyFileSync(logoSrc, join(deployDir, 'logo.png'));

  console.log(`已部署 ${t.name} -> deploy/${t.name}/`);
}

console.log('\n✅ 全部构建并部署完成');
