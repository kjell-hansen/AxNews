<script setup>
import { useNewsStore } from '@/stores/newsStore.js'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import NewsItem from '@/components/NewsItem.vue'
import OfflineNotifyer from '@/components/OfflineNotifyer.vue'
import { setLastVisitNow } from '@/core/visitState.js'
import { updateBadge } from '@/core/badgeService.js'

const newsStore = useNewsStore()
const { allNews } = storeToRefs(newsStore)

onMounted(() => {
  newsStore.init()
  newsStore.fetchNews()
  setLastVisitNow()
  updateBadge()
})
</script>

<template>
  <header>
    <img alt="Logo" class="logo" src="@/assets/icons/logo.png" />
    <div class="wrapper">
      <h1>AX News</h1>
      <h2>Nyheter från Åland</h2>
    </div>
  </header>
  <hr />

  <main>
    <NewsItem v-for="news in allNews" :key="news.id" :newsItem="news" />
  </main>
  <OfflineNotifyer />
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  margin: 0 2rem 0 0;
  width: 50px;
  content: url('@/assets/icons/logo.png');
}

header {
  display: flex;
  place-items: center;
  padding-right: calc(var(--section-gap) / 2);
}
hr {
  height: 2px;
  border: none;
  background: linear-gradient(to right, blue, yellow, red);
  margin-bottom: 0.2rem;
}

main {
  flex: 1;
  overflow: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
@media (prefers-color-scheme: dark) {
  .logo {
    content: url('@/assets/icons/logo_dark.png');
  }
}
</style>
