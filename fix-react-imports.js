// This script helps identify React import issues
// Run with: node fix-react-imports.js

const fs = require('fs');
const path = require('path');

const componentsDir = './src/components';

// Get all JS files in components directory
const files = fs.readdirSync(componentsDir)
  .filter(file => file.endsWith('.js'))
  .map(file => path.join(componentsDir, file));

console.log('Files that may need React import fixes:');
files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  
  // Check if file uses JSX but doesn't import React
  if (content.includes('<') && content.includes('>') && !content.includes('import React')) {
    console.log(`- ${file}: Uses JSX but missing React import`);
  }
  
  // Check if file imports React but doesn't use JSX
  if (content.includes('import React') && !content.includes('<')) {
    console.log(`- ${file}: Imports React but doesn't use JSX`);
  }
});

console.log('\nNote: With React 17+, you may not need to import React for JSX.');
console.log('Consider using the new JSX transform or add // eslint-disable-next-line to suppress warnings.');