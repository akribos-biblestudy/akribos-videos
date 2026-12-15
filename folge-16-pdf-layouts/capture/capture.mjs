import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import session from '../../folge-02-orientierung/capture/session.cjs';

const { chromium } = createRequire(new URL('../../folge-01-erklaervideo/capture/package.json', import.meta.url))('playwright');
const { values } = parseArgs({options: {output: {type: 'string'}, 'update-framing': {type: 'boolean'}}});
const episode = dirname(dirname(fileURLToPath(import.meta.url)));
const specFile = join(episode, 'episode.json');
const spec = JSON.parse(await readFile(specFile, 'utf8'));
const base = new URL(process.env.AKRIBOS_URL);
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname) || !process.env.AKRIBOS_USERNAME?.endsWith('@demo.invalid'))
  throw Error('Nur lokale Demoinstanzen und Testkonten unter @demo.invalid zulässig.');
if (values.output && values['update-framing']) throw Error('Für --update-framing bitte den Standard-Ausgabeordner verwenden.');
const documentId = process.env.AKRIBOS_PDF_DOCUMENT || '27691775-5e33-4642-9c54-6ed50060239d';
if (!/^[a-f0-9-]{36}$/.test(documentId)) throw Error('Erwartet wird eine Dokument-ID.');
const output = resolve(values.output ?? join(episode, 'screenshots'));
await mkdir(output, {recursive: true});
const stage = await mkdtemp(join(output, '.capture-'));
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: {width: 1440, height: 900}, deviceScaleFactor: 2,
  colorScheme: 'light', locale: 'de-DE', timezoneId: 'Europe/Berlin'
});
const page = await context.newPage();
page.setDefaultTimeout(60000);
const frame = n => join(stage, basename(spec.scenes[n-1].image));
const button = name => page.getByRole('button', {name, exact: true});
const pdfForm = page.locator('form:has(input[name=pdfTemplate])');
const template = name => pdfForm.locator('input[value="' + name + '"]');
const save = pdfForm.getByRole('button', {name: 'Speichern', exact: true});

async function shot(n, target) {
  await page.mouse.move(2, 898);
  await page.evaluate(() => Promise.all(Array.from(document.images, img => img.decode())));
  await session.settle(page);
  const position = await target.evaluate(node => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const r = node.matches('input') ? node.getBoundingClientRect() : range.getBoundingClientRect();
    return [Math.round(2*r.x+r.width), Math.round(2*r.y+r.height)];
  });
  const scene = spec.scenes[n-1];
  console.log(n, basename(scene.image), position, scene.focus);
  scene.point = position;
  await page.screenshot({path: frame(n), animations: 'disabled', caret: 'hide'});
}

async function raster(n, file) {
  const name = frame(n);
  execFileSync('pdftoppm', ['-f','1','-l','1','-singlefile','-r','155','-png',file,name.slice(0,-4)]);
  const png = await readFile(name);
  if (png.readUInt32BE(16) !== 1282 || png.readUInt32BE(20) !== 1813)
    throw Error('Unerwartetes PDF-Format bei ' + n);
}

async function selectTemplate(id) {
  await template(id).check();
  await save.click();
  await pdfForm.getByText('Gespeichert.', {exact: true}).waitFor();
}

try {
  await session.signIn(page);
  await session.nav(page, session.reader('Joh3,16', ['ELB1905', 'GERKINGCOMMENTS']));
  await page.getByRole('button', {name:'Konto-Menü'}).click();
  const account = page.getByRole('menuitem', {name: 'Mein Konto', exact: true});
  await account.waitFor();
  await shot(1, account);
  await account.click();
  await button('PDF-Export').click();
  if (!await template('studienausgabe').isChecked()) throw Error('Die Demovorlage muss vor der Aufnahme auf Studienausgabe stehen.');
  const samples = ['studienausgabe', 'buchsatz', 'lesemanuskript'];
  const sampleLink = id => pdfForm.locator('a[href="/pdf-layout-examples/' + id + '.pdf"]');
  await shot(2, sampleLink(samples[0]));
  for (const [i, id] of samples.entries()) {
    const url = new URL(await sampleLink(id).getAttribute('href'), base);
    const response = await context.request.get(url.href, {maxRedirects: 0});
    if (!response.ok() || !response.headers()['content-type']?.startsWith('application/pdf')) throw Error('Beispiel-PDF fehlt: ' + id);
    const file = join(stage, id + '.pdf');
    await writeFile(file, await response.body());
    await raster(i+3, file);
  }
  try {
    await selectTemplate('lesemanuskript');
    await shot(6, save);
    await button('Profil & Sicherheit').click();
    await shot(7, page.locator('input[name=displayName]'));
    await session.nav(page, base.origin + '/notes/' + documentId);
    await page.getByTestId('document-editor').getByText('Gespeichert', {exact: true}).waitFor();
    await page.locator('details.export-menu summary').click();
    const pdf = page.locator('details.export-menu').getByRole('link', {name: 'PDF', exact: true});
    await shot(8, pdf);
    const [download] = await Promise.all([page.waitForEvent('download'), pdf.click()]);
    const file = join(stage, 'export.pdf');
    await download.saveAs(file);
    await raster(9, file);
  } finally {
    await session.nav(page, base.origin + '/account?tab=pdfExport');
    if (!await template('studienausgabe').isChecked()) await selectTemplate('studienausgabe');
    await page.reload();
    if (!await template('studienausgabe').isChecked()) throw Error('Studienausgabe konnte nicht wiederhergestellt werden.');
  }
  for (const {image} of spec.scenes) await rename(join(stage, basename(image)), join(output, basename(image)));
  if (values['update-framing']) await writeFile(specFile, JSON.stringify(spec, null, 2) + '\n');
} finally {
  await browser.close();
  await rm(stage, {recursive:true, force:true});
}
