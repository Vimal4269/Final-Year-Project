const fs = require('fs');
const path = require('path');

const htmlDir = path.join(__dirname, 'stitch_html');
const outDir = path.join(__dirname, 'src', 'pages');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function styleStringToObject(styleStr) {
  if (!styleStr) return '{}';
  const styles = styleStr.split(';').filter(s => s.trim());
  const obj = {};
  for (const s of styles) {
    let [key, val] = s.split(':');
    if (!key || !val) continue;
    key = key.trim();
    val = val.trim();
    // camelCase the key
    key = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    obj[key] = val.replace(/"/g, "'");
  }
  return JSON.stringify(obj);
}

const files = fs.readdirSync(htmlDir);

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const name = file.replace('.html', '');
  
  let html = fs.readFileSync(path.join(htmlDir, file), 'utf-8');
  
  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) continue;
  let bodyContent = bodyMatch[1];
  
  // Convert class to className
  bodyContent = bodyContent.replace(/class="/g, 'className="');
  // Convert for to htmlFor
  bodyContent = bodyContent.replace(/for="/g, 'htmlFor="');
  
  // Fix self-closing tags
  bodyContent = bodyContent.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
  bodyContent = bodyContent.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
  bodyContent = bodyContent.replace(/<hr([^>]*[^\/])>/g, '<hr$1 />');
  bodyContent = bodyContent.replace(/<br([^>]*[^\/])>/g, '<br$1 />');
  
  // Convert style strings to objects
  bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
    return `style={${styleStringToObject(p1)}}`;
  });
  
  // Escape script tags or remove them (we don't need inline scripts from HTML)
  bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  // Wrap in component
  const jsxCode = `import React from 'react';
import { useNavigate } from 'react-router-dom';

const ${name} = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-full relative">
      ${bodyContent}
    </div>
  );
};

export default ${name};
`;
  
  fs.writeFileSync(path.join(outDir, `${name}.jsx`), jsxCode);
  console.log(`Converted ${name}.jsx`);
}
