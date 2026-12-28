const test = require('node:test');
const assert = require('node:assert');
const {findCode, findLinks, parseAI} = require('../sort.js');

test('finds code blocks with language', () => {
  assert.deepStrictEqual(findCode([{text: 'a\n```py\nprint(1)\n```\nb'}]), [{lang: 'py', text: 'print(1)'}]);
});
test('finds each link once, without the full stop', () => {
  assert.deepStrictEqual(findLinks([{text: 'see https://a.com/x.'}, {text: 'https://a.com/x'}]), ['https://a.com/x']);
});
test('reads AI JSON with extra words around it', () => {
  assert.deepStrictEqual(parseAI('Sure!\n{"notes":["n"],"tasks":[1,"t"]}'), {notes: ['n'], tasks: ['t']});
});
test('rejects a reply with no JSON', () => {
  assert.throws(() => parseAI('sorry'));
});
