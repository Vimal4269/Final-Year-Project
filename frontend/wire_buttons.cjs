const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file.endsWith('.jsx')) {
      let code = fs.readFileSync(fullPath, 'utf-8');
      
      // Replace buttons that have className but no onClick
      // Using a regex that avoids buttons that already have onClick
      code = code.replace(/<button\s+className="([^"]+)"\s*>/g, (match, className) => {
        // Skip if there's already an onClick in the file for this button
        // Actually, regex matching across lines is tricky. Let's just do a simple replace on the opening tag if it doesn't contain onClick
        return `<button className="${className}" onClick={() => alert('Feature coming soon - Backend pending')}>`;
      });
      
      // Also catch <button className="..."> with other props? 
      // A safer approach:
      code = code.replace(/<button([^>]+)>/g, (match, props) => {
        if (props.includes('onClick')) return match; // already has onClick
        return `<button${props} onClick={() => alert('Feature coming soon - Backend pending')}>`;
      });

      fs.writeFileSync(fullPath, code);
      console.log(`Wired buttons in ${file}`);
    }
  }
}

processDir(srcDir);
