import { indexedDBService } from './IndexedDBService'
import { getLastVisit } from './visitState'

export async function countUnreadSinceLastVisit() {
  const lastVisit = getLastVisit()
  const allNews = await indexedDBService.getAllNews()

  return allNews.filter((n) => Number(n.timestamp) * 1000 > lastVisit).length
}
