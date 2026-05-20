const fs = require('fs');
const path = require('path');

const htmlDir = path.join(__dirname, 'stitch_html');
const outDir = path.join(__dirname, 'src', 'pages');

function styleStringToObject(styleStr) {
  if (!styleStr) return '{}';
  const styles = styleStr.split(';').filter(s => s.trim());
  const obj = {};
  for (const s of styles) {
    let [key, val] = s.split(':');
    if (!key || !val) continue;
    key = key.trim();
    val = val.trim();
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
  
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) continue;
  let bodyContent = bodyMatch[1];
  
  bodyContent = bodyContent.replace(/class="/g, 'className="');
  bodyContent = bodyContent.replace(/for="/g, 'htmlFor="');
  
  bodyContent = bodyContent.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
  bodyContent = bodyContent.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
  bodyContent = bodyContent.replace(/<hr([^>]*[^\/])>/g, '<hr$1 />');
  bodyContent = bodyContent.replace(/<br([^>]*[^\/])>/g, '<br$1 />');
  bodyContent = bodyContent.replace(/<br>/g, '<br />');
  bodyContent = bodyContent.replace(/<hr>/g, '<hr />');
  bodyContent = bodyContent.replace(/<img>/g, '<img />');
  bodyContent = bodyContent.replace(/<input>/g, '<input />');
  
  bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
    return `style={${styleStringToObject(p1)}}`;
  });
  
  bodyContent = bodyContent.replace(/stroke-width/g, 'strokeWidth');
  bodyContent = bodyContent.replace(/stroke-linecap/g, 'strokeLinecap');
  bodyContent = bodyContent.replace(/stroke-linejoin/g, 'strokeLinejoin');
  bodyContent = bodyContent.replace(/fill-rule/g, 'fillRule');
  bodyContent = bodyContent.replace(/clip-rule/g, 'clipRule');
  
  bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // Fix font variation style
  bodyContent = bodyContent.replace(/style=\{\{"fontVariationSettings":"&quot"\}\}/g, `style={{ fontVariationSettings: "'FILL' 1" }}`);
  bodyContent = bodyContent.replace(/style=\{\{"fontVariationSettings":"&quot[^}]*\}\}/g, `style={{ fontVariationSettings: "'FILL' 1" }}`);

  // Only strip Layout tags from non-login
  if (name !== 'Login') {
    bodyContent = bodyContent.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, '');
    bodyContent = bodyContent.replace(/<header\b[^>]*>[\s\S]*?<\/header>/gi, '');
    bodyContent = bodyContent.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, '');
    
    // IMPORTANT: Remove ONLY the duplicate left sidebar, which has 'w-[240px]' and 'fixed'
    // Do NOT remove the right side panels!
    bodyContent = bodyContent.replace(/<aside[^>]*w-\[240px\][^>]*>[\s\S]*?<\/aside>/gi, '');
    // Some sidebars might not have w-[240px] exactly, but have 'fixed left-0'
    bodyContent = bodyContent.replace(/<aside[^>]*fixed left-0[^>]*>[\s\S]*?<\/aside>/gi, '');

    // Remove the layout margin and height classes
    bodyContent = bodyContent.replace(/ml-\[240px\]/g, '');
    bodyContent = bodyContent.replace(/mt-\[48px\]/g, '');
    bodyContent = bodyContent.replace(/mt-toolbar-height/g, '');
    bodyContent = bodyContent.replace(/pt-toolbar-height/g, '');
    bodyContent = bodyContent.replace(/h-\[calc\(100vh-48px\)\]/g, 'h-full');
    bodyContent = bodyContent.replace(/h-screen/g, 'h-full');
  }

  // Replace href="#" to avoid routing bugs
  bodyContent = bodyContent.replace(/href="#"/g, 'href="#/"');
  
  // Convert HTML comments to JSX comments
  bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

  // Wire buttons with prototype alert
  bodyContent = bodyContent.replace(/<button([^>]+)>/g, (match, props) => {
    if (props.includes('onClick')) return match; 
    return `<button${props} onClick={() => alert('Feature coming soon - Backend pending')}>`;
  });

  const jsxCode = `import React from 'react';
import { useNavigate } from 'react-router-dom';

const ${name} = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-full relative">
      ${name === 'Login' ? '<div className="w-full h-screen relative flex items-center justify-center p-margin-page bg-surface-container-low">' : ''}
      ${bodyContent}
      ${name === 'Login' ? '</div>' : ''}
    </div>
  );
};

export default ${name};
`;

  // Actually, wait, Login.jsx needs the button fix I did manually.
  let finalCode = jsxCode;
  if (name === 'Login') {
    finalCode = finalCode.replace(
      /<button([^>]+)onClick={[^{}]*}[^>]*>[\s\S]*?LOGIN[\s\S]*?<\/button>/, 
      `<button className="w-full h-9 mt-4 bg-primary text-on-primary font-label-caps tracking-widest hover:bg-primary-container hover:text-on-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-primary" onClick={() => navigate('/dashboard')}>LOGIN<span className="material-symbols-outlined text-[18px]">login</span></button>`
    );
  }

  fs.writeFileSync(path.join(outDir, `${name}.jsx`), finalCode);
  console.log(`Rebuilt ${name}.jsx`);
}
