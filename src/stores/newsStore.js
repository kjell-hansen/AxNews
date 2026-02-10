import { ref } from 'vue'
import { defineStore } from 'pinia'
import { indexedDBService } from '@/core/IndexedDBService.js'
import { fetchAndParseNews, syncNews } from '@/core/newsAPI.js'

export const useNewsStore = defineStore('news', () => {
  const allNews = ref([])

  async function init() {
    allNews.value = (await indexedDBService.getAllNews()).sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    )
    setupActiveSync()
    if (navigator.onLine) {
      await syncNews()
    }
  }

  async function fetchNews() {
    try {
      const news = await fetchAndParseNews()
      await indexedDBService.saveNews(news)
      allNews.value = (await indexedDBService.getAllNews()).sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      )
    } catch (error) {
      console.error('Error loading XML:', error)
    }
  }

  function setupActiveSync() {
    // Kör när nätet återkommer
    window.addEventListener('online', async () => {
      ///      console.log('Browser is online. Syncing news now.')
      await syncNews()
      allNews.value = (await indexedDBService.getAllNews()).sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      )
    })

    // Kör var 30:e minut
    const intervalId = setInterval(
      async () => {
        //console.log('Tick, syncing news now.')
        if (navigator.onLine) {
          await syncNews()
          allNews.value = (await indexedDBService.getAllNews()).sort(
            (a, b) => new Date(b.date) - new Date(a.date),
          )
        }
      },
      30 * 60 * 1000,
    )

    return () => clearInterval(intervalId)
  }

  return { init, allNews, fetchNews }
})
