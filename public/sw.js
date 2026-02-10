importScripts('/core/IndexedDBService.js', '/core/newsApi.js')

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-news') {
    //console.log('Syncing news...')
    event.waitUntil(syncNews())
  }
})
