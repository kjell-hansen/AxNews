<script setup>
import { useNewsStore } from '@/stores/newsStore.js'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import NewsItem from '@/components/NewsItem.vue'

const newsStore=useNewsStore()
const {allnews}=storeToRefs(newsStore)

onMounted(()=> {
  newsStore.fetch()
})
</script>

<template>
  <header>
    <img alt="Logo" class="logo" src="@/assets/icons/logo.png" />
  </header>

  <main>
    <NewsItem v-for="news in allnews" :key="news.id" :news="news" />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  margin: 0 2rem 0 0;
  width: 50px;
}

header {
  display: flex;
  place-items: center;
  padding-right: calc(var(--section-gap) / 2);
}

header .wrapper {
  display: flex;
  place-items: flex-start;
  flex-wrap: wrap;
}
</style>
