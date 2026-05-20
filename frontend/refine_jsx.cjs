const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(outDir);

for (const file of files) {
  if (!file.endsWith('.jsx')) continue;
  
  let jsxCode = fs.readFileSync(path.join(outDir, file), 'utf-8');
  
  // Fix the style issue: replace invalid fontVariationSettings
  jsxCode = jsxCode.replace(/style=\{\{"fontVariationSettings":"&quot"\}\}/g, `style={{ fontVariationSettings: "'FILL' 1" }}`);
  jsxCode = jsxCode.replace(/style=\{\{"fontVariationSettings":"&quot[^}]*\}\}/g, `style={{ fontVariationSettings: "'FILL' 1" }}`);

  // Strip layout tags from all files EXCEPT Login
  if (file !== 'Login.jsx') {
    // Remove <nav>...</nav>
    jsxCode = jsxCode.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, '');
    // Remove <header>...</header>
    jsxCode = jsxCode.replace(/<header\b[^>]*>[\s\S]*?<\/header>/gi, '');
    // Remove <footer>...</footer>
    jsxCode = jsxCode.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, '');
  }

  // Also replace `class=` with `className=` just in case my first script missed some nested elements
  // Actually, the first script used replace(/class="/g, 'className="') which was fine.

  // Remove <!-- --> comments as they are invalid in JSX (they should be {/* */})
  jsxCode = jsxCode.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

  fs.writeFileSync(path.join(outDir, file), jsxCode);
  console.log(`Refined ${file}`);
}
