const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(outDir);

for (const file of files) {
  if (!file.endsWith('.jsx')) continue;
  if (file === 'Login.jsx') continue;
  
  let jsxCode = fs.readFileSync(path.join(outDir, file), 'utf-8');
  
  // Remove duplicate sidebar <aside>
  jsxCode = jsxCode.replace(/<aside\b[^>]*>[\s\S]*?<\/aside>/gi, '');

  // Remove duplicate margins that Layout.jsx already handles
  jsxCode = jsxCode.replace(/ml-\[240px\]/g, '');
  jsxCode = jsxCode.replace(/mt-\[48px\]/g, '');
  jsxCode = jsxCode.replace(/mt-toolbar-height/g, '');
  jsxCode = jsxCode.replace(/pt-toolbar-height/g, '');

  // Convert explicit viewport heights to h-full so they fit in Layout.jsx's container
  jsxCode = jsxCode.replace(/h-\[calc\(100vh-48px\)\]/g, 'h-full');
  jsxCode = jsxCode.replace(/h-screen/g, 'h-full');

  // Find any remaining `href="#"` and replace with `href="#/"` or remove it
  // (In React Router with HashRouter, href="#" takes you to the top of the page / root, which redirects to login!)
  // This is WHY buttons weren't working or were breaking the app!
  jsxCode = jsxCode.replace(/href="#"/g, 'href="#/"');

  fs.writeFileSync(path.join(outDir, file), jsxCode);
  console.log(`Fixed layout issues in ${file}`);
}
