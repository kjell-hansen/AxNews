import { ref } from 'vue'
import { defineStore } from 'pinia'
import parseXmlData from '@/services/xmlParserService.js'
import { indexedDBService } from '@/services/IndexedDBService.js'

export const useNewsStore = defineStore('news', () => {
  const allNews = ref([])

  async function init() {
    allNews.value = (await indexedDBService.getAllNews()).sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
    )
  }

  async function fetchNews() {
    try {
      const response = await fetch('/api')
      const xmlText = await response.text()
      const news = await parseXmlData(xmlText)
      await indexedDBService.saveNews(news)
      allNews.value = (await indexedDBService.getAllNews()).sort(
        (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
      )
    } catch (error) {
      console.error('Error loading XML:', error)
    }
  }
  return { init, allNews, fetchNews }
})
