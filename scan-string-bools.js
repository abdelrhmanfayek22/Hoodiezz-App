const fs = require('fs');
const path = require('path');
const root = process.cwd();
function walk(dir) {
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, name.name);
    if (name.isDirectory()) {
      if (full.includes('node_modules')) continue;
      walk(full);
    } else if (/\.(js|jsx|json)$/.test(name.name)) {
      const text = fs.readFileSync(full, 'utf8');
      const lines = text.split(/\r?\n/);
      const boolStringPattern = new RegExp("(?:'true'|\"true\"|'false'|\"false\")");
      lines.forEach((line, idx) => {
        if (boolStringPattern.test(line)) {
          const trimmed = line.trim();
          if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;
          console.log(`${full}:${idx+1}: ${trimmed}`);
        }
      });
    }
  }
}
walk(root);
console.log('SCAN_DONE');
