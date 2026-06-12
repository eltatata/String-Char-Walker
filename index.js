const { printChars } = require('./lib/stringWalker');

const text = process.argv[2] || 'Hello world';

printChars(text);
