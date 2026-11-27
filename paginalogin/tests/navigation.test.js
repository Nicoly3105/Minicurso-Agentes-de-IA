// Run with: node paginalogin/tests/navigation.test.js
// Native browser focus, media queries and anchor scrolling also need browser checks.
const listeners = {};
const attrs = { 'aria-expanded': 'false' };
let open = false;
let focused = false;
const menu = {
  addEventListener: (type, callback) => { listeners[`button:${type}`] = callback; },
  getAttribute: (name) => attrs[name],
  setAttribute: (name, value) => { attrs[name] = value; },
  focus: () => { focused = true; },
};
const navigation = {
  classList: {
    toggle: (_name, value) => { open = value; },
    remove: () => { open = false; },
  },
  addEventListener: (type, callback) => { listeners[`navigation:${type}`] = callback; },
};
const media = {
  matches: true,
  addEventListener: (type, callback) => { listeners[`media:${type}`] = callback; },
};
const document = {
  querySelector: (selector) => selector === '.menu-toggle' ? menu : navigation,
  addEventListener: (type, callback) => { listeners[`document:${type}`] = callback; },
};
const window = { matchMedia: (query) => {
  if (query !== '(max-width: 800px)') throw new Error('Unexpected breakpoint');
  return media;
} };
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const source = typeof menuSource === 'string'
  ? menuSource
  : require('node:fs').readFileSync(require('node:path').join(__dirname, '../js/main.js'), 'utf8');
new Function('document', 'window', source)(document, window);
const click = () => listeners['button:click']();
const assertState = (expected) => {
  assert(open === expected, 'Incorrect menu visibility state');
  assert(attrs['aria-expanded'] === String(expected), 'Incorrect accessible state');
};
assertState(false);
click(); assertState(true);
click(); assertState(false);
click();
listeners['navigation:click']({ target: { closest: () => ({}) } });
assertState(false);
click();
listeners['document:keydown']({ key: 'Escape' });
assertState(false);
assert(focused, 'Escape must restore focus to the menu button');
click();
media.matches = false;
listeners['media:change']({ matches: false });
assertState(false);
media.matches = true;
listeners['media:change']({ matches: true });
assertState(false);
