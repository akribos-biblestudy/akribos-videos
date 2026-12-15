const {
  capture, reader, nav, signIn, settle,
} = require('../../folge-02-orientierung/capture/session.cjs')

async function workspaces(p, take, config) {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(new URL(process.env.AKRIBOS_URL).hostname))
    throw Error('Use an isolated local Akribos demo. This episode saves a workspace.')
  p.setDefaultTimeout(60000)
  await signIn(p)
  const url = new URL(reader(config.reference, ['ELB1905', 'GERKINGCOMMENTS']))
  url.searchParams.set('layout', 'columns-3')
  url.searchParams.append('tab', '1.2:SCH1951:A:' + config.reference)
  await nav(p, url.href)
  const layout = p.getByRole('button', { name: 'Kachelanordnung wählen' }).first()
  const two = p.getByRole('menuitemradio', { name: /Zwei Spalten/ })
  const toggle = p.getByTestId('reader-notes-sidecar-toggle')
  const closeNotes = p.getByRole('button', { name: 'Notizbereich schließen' })
  const workspaces = p.getByRole('button', { name: 'Arbeitsbereiche', exact: true })
  const left = p.getByRole('group', { name: 'Tabs für Bereich 1', exact: true })
  const right = p.getByRole('group', { name: 'Tabs für Bereich 2', exact: true })
  const tab = left.locator('[draggable=true][aria-label="SCH"]')
  const target = right.locator('[draggable=true][aria-label="Kommentar: Ger de Koning"]')
  const divider = p.getByRole('separator', { name: 'Spaltenbreite anpassen' }).first()

  await layout.waitFor()
  await take()
  await layout.click()
  await two.waitFor()
  await take()
  await two.click()
  await p.getByRole('group', { name: 'Tabs für Bereich 3', exact: true }).waitFor({ state: 'hidden' })
  await layout.click()
  await toggle.waitFor()
  await take()
  await toggle.click()
  await closeNotes.waitFor()
  await p.getByRole('searchbox', { name: 'Dokumente durchsuchen' }).waitFor()
  await take()
  await closeNotes.click()
  await closeNotes.waitFor({ state: 'hidden' })

  await tab.waitFor()
  await target.waitFor()
  await take()
  await tab.dragTo(target, { sourcePosition: { x: 26, y: 20 }, targetPosition: { x: 44, y: 20 } })
  await right.locator('[draggable=true][aria-label="SCH"]').waitFor()
  await tab.waitFor({ state: 'detached' })
  await left.getByRole('tab', { name: /ELB/ }).waitFor()
  await settle(p)

  const box = await divider.boundingBox()
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await take()
  await p.mouse.move(x, y)
  await p.mouse.down()
  await p.mouse.move(x + config.dividerDragCssPx, y, { steps: 18 })
  await p.mouse.up()
  await p.waitForFunction(
    ({ oldX, delta }) => document.querySelector('[role=separator]').getBoundingClientRect().x >= oldX + delta - 2,
    { oldX: box.x, delta: config.dividerDragCssPx },
  )
  await take()
  const saved = p.getByRole('menuitem', { name: config.workspaceName, exact: true })
  const standard = p.getByRole('menuitem', { name: 'Standard', exact: true })
  await workspaces.click()
  const add = p.getByRole('menuitem', { name: /Neuer Arbeitsbereich/ })
  await add.waitFor()
  await standard.waitFor()
  if (await saved.count()) throw Error('Use a fresh demo account without ' + config.workspaceName)
  await take()
  await add.click()
  const dialog = p.getByRole('dialog')
  const input = dialog.locator('input').first()
  await input.fill(config.workspaceName)
  const create = dialog.getByRole('button', { name: 'Anlegen' })
  await create.waitFor()
  await take()

  // Wait for the activation POST. The reader URL may stay the same between workspaces.
  async function activate(button) {
    const activated = p.waitForResponse(response =>
      response.request().method() === 'POST' && new URL(response.url()).pathname.startsWith('/workspaces/')
    )
    await button.click()
    await activated
    await layout.waitFor()
    await settle(p)
    await workspaces.click()
  }

  await activate(create)
  await saved.waitFor()
  if (await saved.getAttribute('aria-current') !== 'true') throw Error('New workspace not active')
  await activate(standard)
  await saved.waitFor()
  if (await saved.getAttribute('aria-current')) throw Error('Expected to return to Standard')
  await take()
  await activate(saved)
  await right.locator('[draggable=true][aria-label="SCH"]').waitFor()
  if (Math.abs((await divider.boundingBox()).x - box.x - config.dividerDragCssPx) > 2)
    throw Error('The saved column widths were not restored')
}

// Keep the browser image at its captured size and reserve space above its toolbar for the camera move.
async function addTopMargin(page, png, config) {
  const framed = await page.evaluate(async ({ encoded, margin }) => {
    const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0))
    const screenshot = await createImageBitmap(new Blob([bytes], { type: 'image/png' }))
    const canvas = document.createElement('canvas')
    canvas.width = screenshot.width
    canvas.height = screenshot.height + margin
    const context = canvas.getContext('2d')
    context.fillStyle = '#f6f5ef'
    context.fillRect(0, 0, canvas.width, margin)
    context.drawImage(screenshot, 0, margin)
    screenshot.close()
    return canvas.toDataURL('image/png').split(',')[1]
  }, { encoded: png.toString('base64'), margin: config.topMarginCssPx * config.deviceScaleFactor })
  return Buffer.from(framed, 'base64')
}

capture(__dirname, workspaces, addTopMargin).catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
