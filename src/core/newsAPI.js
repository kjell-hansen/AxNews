import parseXmlData from './xmlParserService.js'
import { indexedDBService } from './IndexedDBService.js'
import { updateBadge } from '@/core/badgeService.js'
import { setLastSyncNow } from '@/core/syncState.js'

export async function fetchAndParseNews() {
  const response = await fetch('api')
  const xmlText = await response.text()
  return parseXmlData(xmlText) // din befintliga parser
}

export async function syncNews() {
  const news = await fetchAndParseNews()
  await indexedDBService.saveNews(news)
  setLastSyncNow()
  await updateBadge()
  //  console.log((new Date).toLocaleString() ,'News synced:', news.length, 'items')
}

// gör tillgängligt för Service Worker
self.syncNews = syncNews
