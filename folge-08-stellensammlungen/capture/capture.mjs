import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { captureEpisode } from '../../scripts/capture-browser.mjs';
import { captureAccountMenu, openVerse, openVerseMenu } from '../../scripts/capture-study.mjs';

const target = JSON.parse(await readFile(new URL('targets.json', import.meta.url), 'utf8'));
let added;
await captureEpisode(import.meta.url, { login:true }, async capture => {
  const { page, go, snap, selected, origin } = capture;
  if (!['localhost', '127.0.0.1', '[::1]'].includes(new URL(origin).hostname))
    throw Error('Use an isolated local Akribos demo. This episode saves a list and a comment.');
  page.setDefaultTimeout(60000);
  await page.setViewportSize({ width: 1320, height: 870 });
  const reader = await openVerse(capture, target);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.waitForTimeout(450);
  const verse = await reader.number.boundingBox();
  console.log('Versnummer', [Math.round(verse.x * 2 + verse.width), Math.round(verse.y * 2 + verse.height)]);
  await captureAccountMenu(capture,{profileShot:1,menuShot:2,destination:'/notes'});
  const nav = page.getByRole('link', { name: 'Stellensammlungen', exact: true }).last();
  await snap(3, nav, { size: [670, 285], offset: [-180,-40], point: nav });
  await nav.click();
  const form = page.locator('form[action$="createList"]');
  await form.locator('input[name=title]').fill(target.collection);
  const create = form.getByRole('button');
  await form.waitFor();
  if (await page.locator('main li a[href^="/lists/"]').count())
    throw Error('Use a fresh demo account without any collections.');
  await snap(4, form, { size: [1050, 330], point: create });
  await create.click();
  await page.waitForURL(/\/lists\/[^/]+$/);
  const href = page.url();
  await page.setViewportSize({ width: 900, height: 760 });
  const field = page.locator('#add-verse');
  const items = page.locator('main ol > li');
  await field.fill(target.range);
  if (await items.count()) throw Error('The new collection was not empty');
  const add = page.getByRole('button',{name:'Zur Stellensammlung hinzufügen'});
  await snap(5, field, {size:[760,500], offset:[129,-44.5], point:add});
  await add.click();
  await items.nth(1).waitFor();
  await items.getByRole('link', {name:'Johannes 1,5',exact:true}).waitFor();
  if (await items.count() !== 2) throw Error('Expected two entries after adding the range');
  if (selected.has(5)) {
    await page.mouse.move(1, page.viewportSize().height - 2);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    added = await page.screenshot({ animations:'disabled', caret:'hide' });
  }
  await page.setViewportSize({ width: 1320, height: 870 });
  const { number } = await openVerse(capture, target);
  const menu = await openVerseMenu(page, number);
  const collections = menu.getByRole('menuitem', { name: 'Stellensammlungen', exact: true });
  await collections.click();
  const list = menu.getByRole('menuitemcheckbox', { name: target.collection, exact: true });
  if (await list.getAttribute('aria-checked') !== 'false')
    throw Error('The third verse is already checked.');
  const label = list.getByText(target.collection, { exact: true });
  await snap(6, [collections, list], { size: [395, 275], offset: [0,-16], point: label });
  const submitted = page.waitForResponse(response =>
    response.request().method() === 'POST' && response.url().endsWith('?/addToList'));
  await list.click();
  await submitted;
  await go(href);
  await items.nth(2).waitFor();
  await items.getByRole('link', {name:'Johannes 8,12',exact:true}).waitFor();
  const first = items.filter({has:page.getByRole('link', {name:'Johannes 1,4',exact:true})});
  await first.getByRole('button', {name:'Kommentar hinzufügen'}).click();
  await first.locator('[contenteditable=true]').fill(target.comment);
  await first.locator('button[type=submit].save-button').click();
  const comment = page.getByText(target.comment, { exact: true });
  await comment.waitFor();
  await snap(7, first, { size: [775, 350] });
  await page.setViewportSize({width:880,height:740});
  const invitation = page.locator('form[action$="inviteMember"]');
  await invitation.locator('input[type=email]').fill(target.invitee);
  const invite = invitation.getByRole('button',{name:'Einladen'});
  await invitation.evaluate(form => form.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await snap(8, invitation, {size:[785,205], offset:[0,-38], point:invite, scroll:false});
  const shareForm=page.locator('form[action$="/share"]');
  const share=shareForm.getByRole('button',{name:'Teilen'});
  await snap(9,shareForm,{size:[570,240],offset:[100,-15],point:share});
});
if (added) {
  const { values } = parseArgs({ options: {
    output: { type: 'string' }, shot: { type: 'string', multiple: true },
    'update-framing': { type: 'boolean' }
  } });
  const directory = values.output || path.resolve(import.meta.dirname, '../screenshots');
  await writeFile(path.join(directory, '03-verse-hinzugefuegt.png'), added);
}
