const fs = require('fs');
const path = require('path');
const vm = require('vm');
const childProcess = require('child_process');

const root = path.resolve(__dirname, '..');
const docs = path.join(root, 'docs');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const exists = relative => fs.existsSync(path.join(docs, relative));

const databaseSource = fs.readFileSync(path.join(docs, 'assets/js/database.js'), 'utf8');
const context = {};
vm.createContext(context);
vm.runInContext(`${databaseSource}; globalThis.__database = database;`, context);
const database = context.__database;
const uniqueHome = new Set(database.home.items.map(item => item.id));
check(database.home.items.length === uniqueHome.size, 'Duplicate catalog project IDs');
check(uniqueHome.size === 22, `Expected 22 unique home IDs, found ${uniqueHome.size}`);
check(database.works.length === uniqueHome.size, 'Catalog and detail counts differ');
for (const id of uniqueHome) check(database.works.filter(work => work.id === id).length === 1, `Expected one detail entry for ${id}`);
check(database.works.find(item => item.id === 'NOHMEN')?.body.technology.includes('Unreal Engine · C++'), 'Nohmen technology is not Unreal Engine · C++');

for (const item of database.home.items) check(exists(`assets/img/${item.image}`), `Missing home image: ${item.image}`);
for (const work of database.works) {
  check(exists(`assets/img/${work.body.image}`), `Missing detail image for ${work.id}: ${work.body.image}`);
  for (const section of work.sections || []) {
    if (section.table) {
      const { caption, headers, rows } = section.table;
      check(caption && headers?.length && rows?.length && rows.every(row => row.length === headers.length), `Invalid table for ${work.id}: ${section.title}`);
      continue;
    }
    check(exists(`assets/gif/${section.image}`), `Missing section image for ${work.id}: ${section.image}`);
    if (section.still) check(exists(`assets/gif/${section.still}`), `Missing still for ${work.id}: ${section.still}`);
  }
}

for (const file of ['assets/js/database.js', 'assets/js/portfolio.js', 'assets/js/contact.js', 'components/navbar.js', 'components/footer.js', 'components/work.js']) {
  try { childProcess.execFileSync(process.execPath, ['--check', path.join(docs, file)], { stdio: 'pipe' }); }
  catch { failures.push(`JavaScript syntax failed: ${file}`); }
}

context.window = {};
context.document = { addEventListener() {} };
vm.runInContext(fs.readFileSync(path.join(docs, 'assets/js/portfolio.js'), 'utf8'), context);
const catalog = context.window.Portfolio.catalog();
const featured = catalog.filter(item => item.featured);
const expectedOrder = 'NOHMEN,MENTAT,FPSNET,UEP,MEMORISLAND,MN';
check(featured.map(item => item.id).join() === expectedOrder, 'Unexpected featured project selection');
check(catalog.slice(0, featured.length).map(item => item.id).join() === expectedOrder, 'Featured projects must lead the catalog');
check(catalog.length === uniqueHome.size + 2, 'Expected both legacy projects in the catalog');
for (const item of catalog) {
  check(item.filter.split(' ').includes('mainProjects') === Boolean(item.featured), `Featured filter mismatch: ${item.id}`);
  check(exists(item.route.split('?')[0]), `Missing project route: ${item.route}`);
}
for (const { id, featured: { role, summary, preview } } of featured) {
  check(role && summary, `Missing featured copy for ${id}`);
  for (const suffix of ['poster', 'preview']) {
    check(exists(`assets/previews/${preview}-${suffix}.webp`), `Missing ${suffix} for ${id}`);
  }
}
check(exists('pdf/CV-2026-SergiSirvent.pdf'), 'Missing CV linked from the home page');
check(exists('assets/media-index.json'), 'Missing media manifest');
for (const route of ['index.html', 'works.html', 'work.html', 'about.html', 'contact.html', 'services.html', 'testIngles.html', 'works/work_LT.html', 'works/work_Sudoku.html']) check(exists(route), `Missing route: ${route}`);
const lasered = fs.readFileSync(path.join(docs, 'works/work_LT.html'), 'utf8');
const sudoku = fs.readFileSync(path.join(docs, 'works/work_Sudoku.html'), 'utf8');
check(lasered.includes('LDD_LaseredToad.pdf') && lasered.includes('n929RXDF7KI'), 'Lasered Toad legacy links missing');
check(sudoku.includes('WFC_Gif.gif') && sudoku.includes('SudokuGif.gif') && sudoku.includes('wave function collapse'), 'Sudoku legacy content missing');
const contact = fs.readFileSync(path.join(docs, 'contact.html'), 'utf8');
check(contact.includes('xzbqjewp') && contact.includes('name="email"') && contact.includes('name="message"') && contact.includes('method="POST"'), 'Contact form contract missing');

if (failures.length) { console.error(`Portfolio QA failed (${failures.length})`); failures.forEach(message => console.error(`- ${message}`)); process.exit(1); }
console.log(`Portfolio QA passed: ${database.works.length} detail IDs, ${uniqueHome.size} unique catalog IDs, local media and legacy contracts verified.`);
