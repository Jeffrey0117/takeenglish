// 站長卡(brand-footer-kit):每個頁面送出前把 <!--owner-card--> 換成卡片,
// 伺服器端寫進 HTML(爬蟲看得到)。沒給 ownerCard 時佔位符直接拿掉。
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createApp } = require('../src/app')
const { TEST_TOKENS } = require('./helpers')

const CARD = '<aside class="bfk-owner">切版職人</aside>'
const fakeCard = { inject: (html) => html.replace('<!--owner-card-->', CARD) }

async function withServer (options, run) {
  const app = createApp({ clipcafe: { async search () { return { total: 0, results: [] } } }, tokens: TEST_TOKENS, ...options })
  const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)) })
  try {
    await run(`http://127.0.0.1:${server.address().port}`)
  } finally {
    server.close()
  }
}

for (const route of ['/', '/index.html', '/watch', '/lessons', '/type', '/me']) {
  test(`${route} carries the owner card`, async () => {
    await withServer({ ownerCard: fakeCard }, async (base) => {
      const res = await fetch(base + route)
      assert.equal(res.status, 200)
      const html = await res.text()
      assert.ok(html.includes(CARD), `${route} has the card`)
      assert.ok(!html.includes('<!--owner-card-->'))
    })
  })
}

test('no owner card configured → the placeholder is just removed', async () => {
  await withServer({}, async (base) => {
    const html = await (await fetch(base + '/')).text()
    assert.ok(!html.includes('<!--owner-card-->'))
    assert.ok(!html.includes('bfk-owner'))
  })
})

// 播放頁右下角有播放控制,浮動的作品手機會擋到 → 這頁放 .bfk-nophone 關掉它
test('/watch turns off the floating works phone', async () => {
  await withServer({ ownerCard: fakeCard }, async (base) => {
    const html = await (await fetch(base + '/watch')).text()
    assert.match(html, /<i class="bfk-nophone" hidden><\/i>/)
  })
})
