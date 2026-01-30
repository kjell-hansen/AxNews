import { ref } from 'vue'
import { defineStore } from 'pinia'
import parseXmlData from '@/services/xmlParserService.js'
export const useNewsStore = defineStore('news', () => {
  const allNews = ref([])

  async function fetchNews() {
    try {
      const response = await fetch('https://alandsradio.ax/service/tv/articles')
      const xmlText = await response.text()
      const news = await parseXmlData(xmlText)
      allNews.value = news
    } catch (error) {
      console.error('Error loading XML:', error)
    }
  }
  return { allNews, fetchNews }
})
