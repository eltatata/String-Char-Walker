/**
 * Walks through a string and runs a callback for each character.
 * Uses the string iterator to correctly handle emojis and unicode characters.
 */
function walk(str, callback) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string');
  }

  let index = 0;
  for (const char of str) {
    callback(char, index);
    index++;
  }
}

/**
 * Walks through a string and prints each character to the console.
 */
function printChars(str) {
  walk(str, (char, index) => {
    console.log(`[${index}] ${char}`);
  });
}

module.exports = { walk, printChars };
