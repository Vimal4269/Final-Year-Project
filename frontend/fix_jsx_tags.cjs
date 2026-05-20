const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(outDir);

for (const file of files) {
  if (!file.endsWith('.jsx')) continue;
  
  let jsxCode = fs.readFileSync(path.join(outDir, file), 'utf-8');
  
  // Fix strict tag `<br>` without attributes
  jsxCode = jsxCode.replace(/<br>/g, '<br />');
  jsxCode = jsxCode.replace(/<hr>/g, '<hr />');
  jsxCode = jsxCode.replace(/<img>/g, '<img />');
  jsxCode = jsxCode.replace(/<input>/g, '<input />');
  
  // Also make sure <br class="..."> gets closed
  // My previous regex might have missed them if they didn't have space?
  jsxCode = jsxCode.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
  jsxCode = jsxCode.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
  jsxCode = jsxCode.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
  jsxCode = jsxCode.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');

  // Fix SVG specific attributes that React complains about
  jsxCode = jsxCode.replace(/stroke-width/g, 'strokeWidth');
  jsxCode = jsxCode.replace(/stroke-linecap/g, 'strokeLinecap');
  jsxCode = jsxCode.replace(/stroke-linejoin/g, 'strokeLinejoin');
  jsxCode = jsxCode.replace(/fill-rule/g, 'fillRule');
  jsxCode = jsxCode.replace(/clip-rule/g, 'clipRule');

  fs.writeFileSync(path.join(outDir, file), jsxCode);
  console.log(`Fixed tags in ${file}`);
}
