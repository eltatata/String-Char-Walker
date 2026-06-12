import { printChars, walk } from 'string-char-walker';

printChars('ESM works!');

walk('abc', (char, index) => {
  console.log(`${index}: ${char}`);
});
