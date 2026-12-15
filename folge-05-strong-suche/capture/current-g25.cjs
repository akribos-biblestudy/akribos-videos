// Take just the two public search shots. No demo login or stored browser profile.
const { chromium } = require('../../folge-01-erklaervideo/capture/node_modules/playwright')
const { reader, nav, search, showFirstResult, settle } = require('../../folge-02-orientierung/capture/session.cjs')
const profile = require('./profile.json')
const path = require('node:path')
const fs = require('node:fs/promises')

async function record() {
  const browser = await chromium.launch()
  try {
    const p = await browser.newPage({
      viewport: profile.statisticViewport, deviceScaleFactor: profile.deviceScaleFactor,
      locale: 'de-DE', colorScheme: 'light'
    })
    await p.context().addCookies(Object.entries({'tour-guest-done': '1','reader-font-scale': String(profile.readerFontScale),theme: 'light'}).map(([name,value])=>({name,value,url:process.env.AKRIBOS_URL})))
    await nav(p, reader('Joh14,27', ['AKRIBOS.ELB']))
    const list = await search(p, 'G25')
    const destination = process.argv[2] || path.join(__dirname,'../screenshots')
    await fs.mkdir(destination, {recursive:true})
    const take = async name => {
      await settle(p)
      await p.mouse.move(1,798)
      await p.screenshot({path:path.join(destination,name+'.png'),animations:'disabled',caret:'hide'})
    }
    await showFirstResult(list)
    await take('03-suche-g25')
    await list.locator('.result-scroll').evaluate(scroll => {
      const chart = scroll.querySelector('.gloss-summary')
      scroll.scrollTop += chart.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 8
    })
    console.log((await list.innerText()).slice(0,320))
    await take('04-vorkommen-uebersetzungen')
  } finally { await browser.close() }
}
record().catch(error => { console.error(error);process.exitCode=1 })
