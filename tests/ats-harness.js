// Test helper: opens index.html in jsdom with each js/ file compiled once and run in the page.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const root = join(__dirname, '..');
const read = (file) => readFileSync(join(root, file), 'utf8');
const indexHtml = read('index.html');
const files = [...indexHtml.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]);
const compiled = files.map((file) => new vm.Script(read(file), { filename: join(root, file) }));
const html = indexHtml.replace(/<script[\s\S]*?<\/script>/g, '');

/** Opens the page. `storage` seeds localStorage; `setup(win)` runs before the scripts. */
async function createApp(storage = {}, setup = () => {}) {
  const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'dangerously' });
  const win = dom.window;
  win.confirm = () => true;
  win.requestAnimationFrame = (cb) => setTimeout(cb, 0);
  Object.entries(storage).forEach(([k, v]) => win.localStorage.setItem(k, v));
  setup(win);
  const context = dom.getInternalVMContext();
  compiled.forEach((script) => script.runInContext(context));
  await new Promise((resolve) => setTimeout(resolve, 140));
  return dom;
}

/** Runs only the scoring and builder files (no page) and returns their globals. */
function loadLogic() {
  const context = vm.createContext({ console });
  vm.runInContext('var AppState = { targetJD: "" };', context);
  compiled.filter((_, i) => /^js\/(score|engine|resume)\//.test(files[i])).forEach((s) => s.runInContext(context));
  return context;
}

module.exports = { createApp, loadLogic, files, read, root };
