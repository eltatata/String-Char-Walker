const { printChars, walk } = require('string-char-walker');

console.log('--- printChars ---');
printChars('Hello npm!');

console.log('--- walk with custom logic ---');
walk('Café 🚀', (char, index) => {
  console.log(`Character at position ${index}: "${char}"`);
});
