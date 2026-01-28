import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useNewsStore = defineStore('news', () => {
  const allNews = ref([])

  function fetch() {

  }

  return { allNews, fetch }
})
