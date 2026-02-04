import { openDB } from 'idb'

const DB_NAME = 'news_db'
const DB_VERSION = 1
const NEWS_STORE = 'news'

class IndexedDBService {
  constructor() {
    this.dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(NEWS_STORE)) {
          const store = db.createObjectStore(NEWS_STORE, {
            keyPath: 'nid',
          })

          store.createIndex('timestamp', 'timestamp')
        }
      },
    })
  }

  async saveNews(newsArray) {
    if (!Array.isArray(newsArray)) return

    const db = await this.dbPromise
    const dbTransaction = db.transaction(NEWS_STORE, 'readwrite')
    const store = dbTransaction.objectStore(NEWS_STORE)

    for (const news of newsArray) {
      await store.put({
        ...news,
        savedAt: Date.now(),
      })
    }

    await dbTransaction.done
  }

  async getAllNews() {
    const db = await this.dbPromise
    return db.getAll(NEWS_STORE)
  }

  async getNewsById(id) {
    const db = await this.dbPromise
    return db.get(NEWS_STORE, id)
  }

  async deleteNews(id) {
    const db = await this.dbPromise
    return db.delete(NEWS_STORE, id)
  }

  async clearAllNews() {
    const db = await this.dbPromise
    return db.clear(NEWS_STORE)
  }
}

export const indexedDBService = new IndexedDBService()
