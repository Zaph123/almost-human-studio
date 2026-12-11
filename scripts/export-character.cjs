// Export the React component's exact neutral markup; never maintain a second rig.
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');

const root = path.resolve(__dirname, '..');
const filename = path.join(root, 'src/characters/AlmostHuman.tsx');
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: {jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020},
}).outputText;
const componentModule = new Module(filename, module);
componentModule.filename = filename;
componentModule.paths = Module._nodeModulePaths(path.dirname(filename));
componentModule._compile(compiled, filename);
const svg = renderToStaticMarkup(React.createElement(componentModule.exports.AlmostHuman)) + '\n';
const destination = path.join(root, 'public/assets/characters/almost-human-neutral.svg');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(destination, 'utf8') !== svg) throw new Error('Neutral SVG is stale. Run pnpm character:export.');
  console.log('PASS: standalone SVG exactly matches default React component markup.');
} else {
  fs.writeFileSync(destination, svg);
  console.log('Exported public/assets/characters/almost-human-neutral.svg');
}
