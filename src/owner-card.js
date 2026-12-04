// 站長卡:清單在作品站的 brand.json,改那一份各站就跟著變。
// 連不到時用下面這份內建的。
const { startOwnerCard } = require('brand-footer-kit')

const FALLBACK = {
  brand: { name: '切版職人', home: 'https://jeffrey0117.github.io/' },
  owner: {
    name: '切版職人',
    links: [
      { label: 'Pipee：拖放部署，即時上線', url: 'https://pipee.tw/' },
      { label: 'Pokkit：隨手一丟就分享', url: 'https://pokkit.pipee.tw/' },
      { label: '我做的所有東西', url: 'https://jeffrey0117.github.io/' }
    ]
  }
}

function createOwnerCard () {
  return startOwnerCard({
    url: process.env.BRAND_LIST_URL || 'https://jeffrey0117.github.io/brand.json',
    currentUrl: 'https://phrase.pipee.tw/',
    fallback: FALLBACK
  })
}

module.exports = { createOwnerCard }
