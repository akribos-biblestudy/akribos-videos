// Browseraufnahmen 19–22. npm ci --prefix folge-01-erklaervideo/capture
// node scripts/capture-plans.mjs [--output /tmp/leseplanbilder] [--frames /tmp/frames.json]
// Zwei frische Browserprofile. Die Uhr läuft im Beispiel vom 14. bis 19. Dezember 2026.
// Im Gastmodus entstehen 19, 21 und 22. Für Folge 20 separat mit --account auf
// einer lokalen Demo-Instanz mit neuem, leerem Demokonto ausführen. Dafür werden
// AKRIBOS_URL, AKRIBOS_USERNAME, AKRIBOS_PASSWORD und AKRIBOS_BIBLE=ELB1905 verwendet.
// Die zweite Lesebestätigung läuft dann über das Protokoll des App-Clients.
import { strict as assert } from 'node:assert';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { parseArgs } from 'node:util';

const require = createRequire(new URL('../folge-01-erklaervideo/capture/package.json', import.meta.url));
const { chromium } = require('playwright');
const { values } = parseArgs({ options: { output: { type:'string' }, frames: { type:'string' }, account: {type:'boolean'} } });
const output = path.resolve(values.output || path.join(import.meta.dirname, '..'));
const dirs = {
  19: 'folge-19-leseplan-erstellen',
  20: 'folge-20-leseplan-app',
  21: 'folge-21-lesetag-nachholen',
  22: 'folge-22-leseplan-teilen'
};
const origin = new URL(process.env.AKRIBOS_URL ?? 'https://akribos.de').origin;
if (values.account) {
  assert(['localhost','127.0.0.1','[::1]'].includes(new URL(origin).hostname),
    'Für --account ist ein lokaler AKRIBOS_URL erforderlich.');
  assert(process.env.AKRIBOS_USERNAME && process.env.AKRIBOS_PASSWORD,
    'Bitte ein leeres lokales Demokonto angeben.');
}
const resource = process.env.AKRIBOS_BIBLE ?? 'AKRIBOS.ELB';
const viewport = { width:1280, height:720 };
const scale = 1.5;
const frames = {};
const browser = await chromium.launch({
  args:['--lang=de-DE'],
  env:{...process.env, LANG:'de_DE.UTF-8', LANGUAGE:'de_DE.UTF-8'}
});

async function demoPage(day) {
  const context = await browser.newContext({
    baseURL:origin, viewport, deviceScaleFactor:scale, colorScheme:'light',
    locale:'de-DE', timezoneId:'Europe/Berlin'
  });
  await context.addCookies(Object.entries({'tour-guest-done':'1','reader-font-scale':'115','theme':'light'})
    .map(([name,value]) => ({name,value,url:origin})));
  await context.grantPermissions(['clipboard-write','clipboard-read'], {origin});
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  await page.clock.setFixedTime(new Date('2026-12-' + day + 'T08:12:00+01:00'));
  return page;
}

async function shot(page, episode, name, focus, point) {
  if ((episode === 20) !== !!values.account) return;
  const image = path.join(dirs[episode], 'screenshots', name+'.png');
  const target = path.join(output,image);
  await mkdir(path.dirname(target),{recursive:true});
  await page.mouse.move(2,viewport.height-2);
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(360);
  const frame = {focus:focus.map(n=>Math.round(n*scale))};
  if (point) {
    const rect = await point.boundingBox();
    assert(rect, 'Unsichtbares Bedienelement in '+image);
    const x = rect.x + rect.width/2, y = rect.y + rect.height/2;
    assert(x > 0 && x < viewport.width && y > 0 && y < viewport.height,
      'Klickziel außerhalb des Bildes in '+image+': '+x+','+y);
    frame.point = [x,y].map(n=>Math.round(n*scale));
  }
  await page.screenshot({path:target,animations:'disabled',caret:'hide'});
  frames[image] = frame;
  console.log(image, JSON.stringify(frame));
}
async function chapter(page, n) {
  const ref = 'Joh'+n;
  const query = new URLSearchParams({layout:'single',focus:'1',tab:'1.1:'+resource+':A:'+ref,active:'1.1'});
  await page.goto('/'+ref+'?'+query);
  await page.locator('[data-verse-key="43:'+n+':1"]').first().waitFor();
}
const button = (page, name) => page.getByRole('button',{name,exact:true});
const top = page => page.evaluate(() => window.scrollTo(0,0));
const end = page => page.evaluate(() => window.scrollTo(0,document.documentElement.scrollHeight));

async function capture() {
  const page = await demoPage(14);
  const snap = (...args) => shot(page, ...args);
  const btn = name => button(page,name);
  const text = label => page.getByText(label,{exact:true});
  const progress = n => text(n+' von 6 gelesen').waitFor();
  const read = page.getByTestId('reading-plan-row').getByRole('button',{name:'Gelesen'}).first();
  const openPlans = page.getByTestId('reading-plan-row').locator('a.plan-label').first();
  const day = page.locator('ol.schedule li');
  const history = btn('Verlauf');
  const saturday = page.locator('.month').getByRole('button',{name:/Samstag, 19. Dezember 2026/});
  if (values.account) {
    await page.goto('/login');
    assert.equal(new URL(page.url()).origin, origin);
    await page.getByLabel('E-Mail-Adresse').fill(process.env.AKRIBOS_USERNAME);
    await btn('Weiter').click();
    await page.locator('input[type=password]').waitFor();
    assert.equal(new URL(page.url()).origin, origin);
    await page.locator('input[type=password]').fill(process.env.AKRIBOS_PASSWORD);
    await btn('Anmelden').click();
    await page.waitForURL(url => url.origin===origin && url.pathname!=='/login');
  }
  await chapter(page,1);
  const menu = page.locator('[data-tour-target="user-menu"]');
  await menu.click();
  const plans = page.getByRole('menuitem',{name:'Lesepläne'});
  await snap(19,'01-kontomenue',[645,0,635,450],plans);
  await plans.click();
  const own = page.locator('.templates').getByRole('button',{name:'Eigene Auswahl'});
  await page.getByRole('heading', {name:'Lesepläne',exact:true}).click();
  await plans.waitFor({state:'hidden'});
  if (values.account) {
    await page.getByText(/Pläne und Fortschritt sind mit deinem Konto synchronisiert/).waitFor();
    assert.equal(await btn('Neuer Plan').count(),0,'Für die Aufnahme ein leeres Demokonto verwenden.');
  }
  await own.waitFor();
  await snap(19,'02-vorlagen',[105,205,1070,365],own);
  await own.click();
  const title = page.getByLabel('Name des Plans');
  await title.fill('Johannes in zwei Wochen');
  await page.locator('.controls h3').click();
  await end(page);
  await snap(19,'03-umfang',[110,35,700,390],title);
  for (const name of ['Dienstag','Donnerstag','Samstag','Sonntag']) await btn(name).click();
  await page.getByLabel('Anzahl').fill('2');
  await page.getByLabel('Zeiteinheit').selectOption({value:'Wochen'});
  await page.locator('.controls h3').click();
  await end(page);
  const weight = page.getByLabel('Kapitel nach ihrer Verszahl gewichten');
  const preview = page.locator('.preview');
  const start = btn('Plan starten');
  await snap(19,'04-lesetage',[110,255,700,425],btn('Freitag'));
  await weight.uncheck();
  await preview.getByText('Johannes 5–7',{exact:true}).waitFor();
  await snap(19,'05-ungewichtet',[105,70,1070,590],weight);
  await weight.check();
  await preview.getByText('Johannes 5–6',{exact:true}).waitFor();
  await snap(19,'06-gewichtet',[105,70,1070,590],start);
  await start.click();
  await progress(0);
  const section = page.getByRole('link',{name:'Abschnitt lesen'});
  await snap(19,'07-abschnitt',[105,142,760,462],section);
  await section.click();
  await read.waitFor();
  await snap(19,'08-johannes',[120,40,1040,575]);
  await chapter(page,4);
  await read.waitFor();
  await snap(20,'01-gelesen',[100,40,1150,400],read);
  await read.click();
  await openPlans.click();
  await progress(1);
  await snap(20,'02-eins-von-sechs',[100,235,730,475]);
  await page.clock.setFixedTime(new Date('2026-12-16T08:48:00+01:00'));
  if (values.account) {
    await page.getByText(/Pläne und Fortschritt sind mit deinem Konto synchronisiert/).waitFor();
    const browserState = await page.evaluate(() => {
      const prefix = 'akribos:leseplan-probe:1:';
      const key = Object.keys(localStorage).find(key=>key.startsWith(prefix) && !key.endsWith(':gast'));
      return {owner:key.slice(prefix.length),id:JSON.parse(localStorage.getItem(key)).active};
    });
    const data = {owner:browserState.owner,client:crypto.randomUUID().replaceAll('-',''),after:0,revision:null};
    const mobile = async changes => {
      const response = await page.request.post('/api/reading-plans',{
        headers:{origin, 'x-akribos-app':'1','x-akribos-reader-mode':'local'},
        data:{...data,changes},maxRedirects:0
      });
      assert.equal(response.status(),200);
      const {library} = await response.json();
      assert.equal(library.active,browserState.id);
      return library.plans[0].done;
    };
    assert.deepEqual(await mobile([]),[0]);
    assert.deepEqual(await mobile([{
      kind:'mark', id:browserState.id, index:1, at:'2026-12-16T07:48:00.000Z'
    }]),[0,1]);
    await btn('Jetzt abgleichen').click();
  } else {
    await day.nth(1).locator('.check').click();
  }
  await progress(2);
  await top(page);
  await snap(20,'09-zwei-von-sechs',[100,235,730,475]);
  if (values.account) return;
  await page.clock.setFixedTime(new Date('2026-12-19T10:12:00+01:00'));
  await end(page);
  const fri = day.nth(2).locator('a');
  await snap(21,'01-freitag',[95,105,745,530],fri);
  await fri.click();
  await read.waitFor();
  await chapter(page,9);
  await read.waitFor();
  await snap(21,'02-gelesen',[100,40,1150,400],read);
  await read.click();
  await openPlans.click();
  await progress(3);
  await history.click();
  await saturday.waitFor();
  await snap(21,'03-verlauf',[125,145,1040,555],saturday);
  await saturday.click();
  await snap(21,'04-samstag',[125,245,1040,452]);
  await btn('Meine Pläne').click();
  await page.clock.setFixedTime(new Date('2026-12-19T10:14:00+01:00'));
  await day.nth(3).locator('.check').click();
  await progress(4);
  await history.click();
  await saturday.click();
  const undo = btn('Wieder als offen markieren · Johannes 10–12');
  await snap(21,'05-rueckgaengig',[105,222,730,450],undo);
  await undo.click();
  await undo.waitFor({state:'detached'});
  await snap(21,'06-korrigiert',[105,222,730,450]);
  await btn('Meine Pläne').click();
  await progress(3);
  await top(page);
  await snap(21,'07-pausieren',[535,150,646,455],btn('Plan pausieren'));
  await btn('Plan pausieren').click();
  await snap(21,'08-fortsetzen',[105,190,1060,465],btn('Plan fortsetzen'));
  await btn('Plan fortsetzen').click();
  await snap(22,'01-plan-teilen',[105,190,1060,465],btn('Plan teilen'));
  await btn('Plan teilen').click();
  const copy = btn('Link kopieren');
  await snap(22,'02-link-kopieren',[682,226,523,494],copy);
  await copy.click();
  await btn('Kopiert').waitFor();
  const url = await page.evaluate(()=>navigator.clipboard.readText());
  assert.equal(new URL(url).origin,origin);
  assert.equal(new URL(url).pathname,'/leseplaene');
  assert.equal(new URL(url).searchParams.get('weekdays'),'1,3,5');
  await snap(22,'03-kopiert',[682,226,523,494]);
  const second = await demoPage(19);
  await second.goto(url);
  await second.getByRole('heading',{name:'Geteilte Vorlage übernehmen'}).waitFor();
  await shot(second,22,'04-vorlage',[105,210,1070,510]);
  await second.getByLabel('Beginn').fill('2026-12-21');
  await second.locator('.controls h3').click();
  await end(second);
  const go = button(second,'Plan starten');
  await shot(second,22,'05-beginn',[105,70,1070,590],go);
  await go.click();
  await second.getByText('0 von 6 gelesen',{exact:true}).waitFor();
  await progress(3);
  await shot(second,22,'06-neuer-plan',[105,190,1060,465]);
}

try {
  await capture();
  if (values.frames) await writeFile(values.frames, JSON.stringify(frames,null,2)+'\n');
} finally {
  await browser.close();
}
